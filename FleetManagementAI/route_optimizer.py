import requests

from distance_matrix import create_distance_matrix
from utils import print_route
from ortools.constraint_solver import routing_enums_pb2
from ortools.constraint_solver import pywrapcp


# ==========================================
# Get Full Road Geometry from OpenRouteService
# ==========================================
def get_road_geometry(stops):

    API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImQ4YzAzM2MwNTM4OTQzOTRiYjEyODQ1NWQ4YjYwMjdhIiwiaCI6Im11cm11cjY0In0="

    coordinates = []

    for stop in stops:
        coordinates.append([
            stop["y"],   # longitude
            stop["x"]    # latitude
        ])

    response = requests.post(
        "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
        json={
            "coordinates": coordinates
        },
        headers={
            "Authorization": API_KEY,
            "Content-Type": "application/json"
        }
    )

    if response.status_code != 200:
        print("OpenRouteService Error:")
        print(response.text)
        return []

    geometry = response.json()["features"][0]["geometry"]["coordinates"]

    return [
        [point[1], point[0]]
        for point in geometry
    ]


# ==========================================
# Route Optimization
# ==========================================
def optimize_route(stops):

    distance_matrix = create_distance_matrix(stops)

    manager = pywrapcp.RoutingIndexManager(
        len(distance_matrix),
        1,
        0
    )

    routing = pywrapcp.RoutingModel(manager)

    def distance_callback(from_index, to_index):

        from_node = manager.IndexToNode(from_index)
        to_node = manager.IndexToNode(to_index)

        return int(distance_matrix[from_node][to_node] * 100)

    transit_callback_index = routing.RegisterTransitCallback(
        distance_callback
    )

    routing.SetArcCostEvaluatorOfAllVehicles(
        transit_callback_index
    )

    search_parameters = pywrapcp.DefaultRoutingSearchParameters()

    search_parameters.first_solution_strategy = (
        routing_enums_pb2.FirstSolutionStrategy.PATH_CHEAPEST_ARC
    )

    solution = routing.SolveWithParameters(
        search_parameters
    )

    if solution is None:
        return {
            "error": "No route found."
        }

    optimized_route = []

    index = routing.Start(0)

    total_distance = 0

    while not routing.IsEnd(index):

        node = manager.IndexToNode(index)

        optimized_route.append(stops[node])

        previous_index = index

        next_index = solution.Value(
            routing.NextVar(index)
        )

        if routing.IsEnd(next_index):
            break

        total_distance += routing.GetArcCostForVehicle(
            previous_index,
            next_index,
            0
        )

        index = next_index

    print_route(optimized_route)

    average_speed = 60

    estimated_time = round(
        (total_distance / 100) / average_speed,
        2
    )

    # ==========================================
    # Fetch Full Road Geometry
    # ==========================================
    road_coordinates = get_road_geometry(
        optimized_route
    )

    return {

        "optimizedRoute": optimized_route,

        "roadCoordinates": road_coordinates,

        "totalDistance": round(
            total_distance / 100,
            2
        ),

        "estimatedTime": f"{estimated_time} Hours"

    }
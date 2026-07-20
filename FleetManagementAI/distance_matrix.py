import math

# Earth's radius in kilometers
EARTH_RADIUS = 6371.0


def haversine_distance(point1, point2):
    """
    Calculate the distance between two GPS coordinates
    using the Haversine formula.

    Parameters:
        point1 (dict): {"x": latitude, "y": longitude}
        point2 (dict): {"x": latitude, "y": longitude}

    Returns:
        float: Distance in kilometers.
    """

    lat1 = math.radians(point1["x"])
    lon1 = math.radians(point1["y"])
    lat2 = math.radians(point2["x"])
    lon2 = math.radians(point2["y"])

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1)
        * math.cos(lat2)
        * math.sin(dlon / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return EARTH_RADIUS * c


def create_distance_matrix(stops):

    matrix = []

    for from_stop in stops:

        row = []

        for to_stop in stops:

            distance = haversine_distance(from_stop, to_stop)

            row.append(round(distance, 2))

        matrix.append(row)

    return matrix
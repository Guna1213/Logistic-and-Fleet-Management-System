from flask import Flask, request, jsonify

from route_optimizer import optimize_route

app = Flask(__name__)


@app.get("/")
def home():
    return jsonify({
        "message": "Fleet Management AI Service Running",
        "status": "Success"
    })


@app.post("/optimize-route")
def optimize():

    data = request.get_json()

    print("\n========== RECEIVED JSON ==========")
    print(data)
    print("===================================\n")

    # Check request body
    if data is None:
        return jsonify({
            "error": "No JSON body received"
        }), 400

    # Read stops
    if "stops" in data:
        stops = data["stops"]
    else:
        stops = data.get("Stops")

    # Check stops
    if not stops:
        return jsonify({
            "error": "No stops received."
        }), 400

    print("Stops:")
    print(stops)

    # Optimize route
    result = optimize_route(stops)

    return jsonify(result)


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
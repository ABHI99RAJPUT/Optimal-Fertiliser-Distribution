from flask import Flask, request, jsonify
from flask_cors import CORS
from aco import ACO
import numpy as np
import time

app = Flask(__name__)
CORS(app)

@app.route('/optimize', methods=['POST'])
def optimize():
    data = request.json

    farms = data.get('farms', [])
    capacity = int(data.get('capacity', 0))

    # ✅ Validation
    if not farms or len(farms) < 1:
        return jsonify({"error": "Provide at least 1 farm"}), 400

    if capacity <= 0:
        return jsonify({"error": "Capacity must be > 0"}), 400

    # ✅ Add depot explicitly
    depot = data.get("depot", {"x": 0, "y": 0})

    coords = np.array(
        [[depot['x'], depot['y']]] +
        [[f['x'], f['y']] for f in farms]
    )

    demands = [0] + [f['demand'] for f in farms]

    # ✅ Distance matrix
    dist_matrix = np.linalg.norm(coords[:, np.newaxis] - coords, axis=2)

    # ✅ Optional tuning params
    n_ants = int(data.get("ants", 20))
    n_iter = int(data.get("iterations", 100))

    # ✅ Run ACO
    start = time.time()
    aco = ACO(dist_matrix, demands, capacity, n_ants=n_ants, n_iterations=n_iter)
    best_path, best_dist = aco.run()
    end = time.time()

    # ✅ Convert to coordinates for frontend
    route_coords = [coords[i].tolist() for i in best_path]

    return jsonify({
        "path": best_path,
        "route": route_coords,
        "total_distance": round(best_dist, 2),
        "execution_time": round(end - start, 2)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
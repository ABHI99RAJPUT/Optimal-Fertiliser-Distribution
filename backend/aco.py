import numpy as np
import random

class ACO:
    def __init__(self, distances, demands, capacity,
                 n_ants=20, n_iterations=100,
                 alpha=1.0, beta=2.0, rho=0.1):

        self.distances = distances
        self.demands = demands
        self.capacity = capacity
        self.n_ants = n_ants
        self.n_iterations = n_iterations
        self.alpha = alpha
        self.beta = beta
        self.rho = rho
        self.n_nodes = len(distances)

        self.pheromone = np.ones((self.n_nodes, self.n_nodes)) * 0.1

    def run(self):
        best_path = None
        best_dist = float('inf')

        for _ in range(self.n_iterations):
            all_paths = self._construct_solutions()

            # ✅ Track best
            all_paths.sort(key=lambda x: x[1])
            if all_paths[0][1] < best_dist:
                best_path, best_dist = all_paths[0]

            self._update_pheromones(all_paths)

        return best_path, best_dist

    def _construct_solutions(self):
        solutions = []

        for _ in range(self.n_ants):
            path = [0]
            current_load = 0
            visited = {0}
            total_dist = 0

            while len(visited) < self.n_nodes:
                curr = path[-1]

                feasible_nodes = [
                    i for i in range(1, self.n_nodes)
                    if i not in visited and current_load + self.demands[i] <= self.capacity
                ]

                if not feasible_nodes:
                    # return to depot
                    total_dist += self.distances[curr][0]
                    path.append(0)
                    current_load = 0
                    continue

                next_node = self._select_next(curr, feasible_nodes)

                total_dist += self.distances[curr][next_node]
                current_load += self.demands[next_node]
                path.append(next_node)
                visited.add(next_node)

            # return to depot
            total_dist += self.distances[path[-1]][0]
            path.append(0)

            solutions.append((path, total_dist))

        return solutions

    def _select_next(self, curr, feasible_nodes):
        # ✅ small exploration (avoid stuck)
        if random.random() < 0.1:
            return random.choice(feasible_nodes)

        probs = []
        for node in feasible_nodes:
            tau = self.pheromone[curr][node] ** self.alpha
            eta = (1.0 / (self.distances[curr][node] + 1e-10)) ** self.beta
            probs.append(tau * eta)

        total = sum(probs)
        probs = [p / total for p in probs]

        return random.choices(feasible_nodes, weights=probs)[0]

    def _update_pheromones(self, all_paths):
        # ✅ evaporation
        self.pheromone *= (1 - self.rho)

        # ✅ elitist update (only best ants)
        top_k = max(1, self.n_ants // 5)
        best_paths = all_paths[:top_k]

        for path, dist in best_paths:
            contribution = 2.0 / dist  # stronger reinforcement
            for i in range(len(path) - 1):
                u, v = path[i], path[i+1]
                self.pheromone[u][v] += contribution

        # ✅ clamp values (stability)
        self.pheromone = np.clip(self.pheromone, 0.01, 10)
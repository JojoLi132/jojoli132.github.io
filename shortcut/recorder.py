# Measurement adapter for the separate corridor experiment.\n# Supply the solver and queue class locally. Course solutions are not included.\nclass Corridor:
    # A separate experiment for the portfolio. Coordinates start at top left.
    grid = ("....#......", ".##.#.####.", "...#...#...", "S...+++...G",
            ".##.###.##.", "...........", "...##.##...")

    def __init__(self, toll):
        self.toll = toll
        self.trace = []

    def getStartState(self):
        return (0, 3)

    def isGoalState(self, pos):
        return pos == (10, 3)

    def getSuccessors(self, pos):
        x, y = pos
        edges = []
        for action, dx, dy in [('N',0,-1), ('S',0,1), ('E',1,0), ('W',-1,0)]:
            a, b = x + dx, y + dy
            if 0 <= a < 11 and 0 <= b < 7 and self.grid[b][a] != '#':
                cost = self.toll if self.grid[b][a] == '+' else 1
                edges.append(((a, b), action, cost))
        self.trace.append((pos, edges))
        return edges

def distance(pos, problem):
    x, y = pos
    return abs(10 - x) + abs(3 - y)

def measure(solver, toll):
    problem = Corridor(toll)
    moves = solver(problem)
    graph = dict(problem.trace)
    route = [problem.getStartState()]
    cost = 0
    for move in moves:
        dest, weight = next((point, w) for point, a, w in graph[route[-1]] if a == move)
        route.append(dest)
        cost += weight
    assert problem.isGoalState(route[-1])
    assert len(graph) == len(problem.trace)
    return dict(route=route, cost=cost, expanded=list(graph))

def observe(queue_type, solver, toll):
    # Record removals without changing queue order or the solver.
    original = queue_type.pop
    popped = []
    def recorded(queue):
        node = original(queue)
        popped.append((node[0], node[3] if len(node) == 4 else None))
        return node
    queue_type.pop = recorded
    try:
        run = measure(solver, toll)
    finally:
        queue_type.pop = original
    seen = set()
    steps = []
    for index, (pos, g) in enumerate(popped, 1):
        if pos not in seen:
            seen.add(pos)
            steps.append([index, g])
    assert list(dict.fromkeys(pos for pos, _ in popped)) == run['expanded'] + [run['route'][-1]]
    run['removals'] = steps
    return run

def observe(problem, solver, queue_type):
    """Record queue removals and successor calls without changing search order."""
    pop = queue_type.pop
    expand = problem.getSuccessors
    removed, expanded = [], []
    def record_pop(queue):
        priority = queue.heap[0][0] if hasattr(queue, 'heap') else None
        node = pop(queue)
        removed.append((node, priority))
        return node
    def record_expand(state):
        expanded.append((state, len(removed)))
        return expand(state)
    queue_type.pop = record_pop
    problem.getSuccessors = record_expand
    try:
        actions = solver(problem)
    finally:
        queue_type.pop = pop
        problem.getSuccessors = expand
    return actions, removed, expanded

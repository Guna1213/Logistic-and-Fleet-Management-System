def print_route(route):
    """
    Print optimized route.
    """

    print("\nOptimized Route\n")

    for index, stop in enumerate(route, start=1):

        print(
            f"{index}. {stop['name']}"
        )
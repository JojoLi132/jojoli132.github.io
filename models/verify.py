"""Save results.json beside this file and run with Python 3 (no dependencies)."""
from pathlib import Path
import json
import math

data = json.loads(Path(__file__).with_name("results.json").read_text(encoding="utf-8"))
for model in data["models"]:
    a, b, c, d = model["p"]
    for i, split in enumerate(("train", "test")):
        points = data["samples"][i]
        residuals = [a*x**b + c*x + d - y for x, y in points]
        mse = sum(r*r for r in residuals) / len(points)
        assert math.isclose(mse, model["mse"][i], abs_tol=1e-12)
        print(model["name"], split, len(points), "MSE", round(mse, 10))

for dataset in data["sets"]:
    # Coordinates were rounded for display. Compare with the full-precision ratio.
    captured = sum(u*u + v*v for u, v in dataset["points"])
    ratio = captured / dataset["centeredEnergy"]
    assert abs(ratio - sum(dataset["variance"])) < 1e-5
    print(dataset["name"], "variance retained", round(100 * ratio, 2), "%")

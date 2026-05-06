import subprocess
import sys

# (x, n)
cases = [
    (5, 2),
    (5, 3),
    (7, 1),
    (1000000000, 1000000000),
    (1000000000, 999999999),
]

for x, n in cases:
    result = subprocess.run(
        [sys.executable, "main.py"],
        input=f"1\n{x} {n}\n",
        capture_output=True,
        text=True,
    )
    print(result.stdout.strip())

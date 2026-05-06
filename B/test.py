import subprocess
import sys

cases = [4, 7, 24, 998244353998244352]

for n in cases:
    result = subprocess.run(
        [sys.executable, "main.py"],
        input=f"1\n{n}\n",
        capture_output=True,
        text=True,
    )
    print(result.stdout.strip())

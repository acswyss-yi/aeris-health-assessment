t = int(input())

for _ in range(t):
    n = int(input())

    # Impossible cases
    if n % 2 == 1 or n < 4:
        print(-1)
        continue

    mn = (n + 5) // 6

    mx = n // 4

    if 4 * mn > n or 6 * mx < n:
        print(-1)
    else:
        print(mn, mx)
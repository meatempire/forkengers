"""Refresh GitHub metadata atomically. Checks and dry runs never write."""
import argparse
from datetime import datetime, timezone
from http.client import HTTPException
import json
import os
from pathlib import Path
import sys
import tempfile
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from validate_data import SOURCE, load, validate


def save(data):
    validate(data)
    with tempfile.NamedTemporaryFile(dir=SOURCE.parent, delete=False) as tmp:
        path = Path(tmp.name)
    try:
        path.write_bytes((json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode())
        path.replace(SOURCE)
    finally:
        path.unlink(missing_ok=True)


def sync(args):
    data = load(SOURCE)
    headers = {"User-Agent": "forkengers-sync", "Accept": "application/vnd.github+json"}
    if os.getenv("GITHUB_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    failed = False
    for i, project in enumerate(data["projects"]):
        repo = project["repo"]
        if i:
            time.sleep(0.2)
        request = Request("https://api.github.com/repos/" + repo, headers=headers)
        last_exc = None
        for attempt in range(3):
            try:
                with urlopen(request, timeout=args.timeout) as response:
                    result = json.load(response)
                    print(f"{repo}: HTTP {response.status}")
                count = result.get("stargazers_count") if isinstance(result, dict) else None
                if type(count) is not int or count < 0:
                    raise ValueError("invalid stargazers_count")
                project["stars"] = count
                if type(result.get("archived")) is bool:
                    project["archived"] = result["archived"]
                if isinstance(result.get("pushed_at"), str):
                    project["pushedAt"] = result["pushed_at"]
                if not args.check_links:
                    print(f"  {count} stars")
                last_exc = None
                break
            except HTTPError as exc:
                print(f"{repo}: HTTP {exc.code}", file=sys.stderr)
                failed = True
                last_exc = None
                if exc.code in (403, 429):
                    reset = exc.headers.get("X-RateLimit-Reset", "unknown")
                    print(f"Access denied or rate limited. Retry later (reset epoch {reset}).",
                          file=sys.stderr)
                    return 1
                break
            except (HTTPException, URLError, OSError, ValueError) as exc:
                last_exc = exc
                if attempt < 2:
                    time.sleep(1.0 * (attempt + 1))
        if last_exc is not None:
            print(f"{repo}: {last_exc}", file=sys.stderr)
            failed = True
    if failed:
        print("Incomplete sync. Catalog unchanged.", file=sys.stderr)
        return 1
    if not (args.dry_run or args.check_links):
        data["starsSyncedAt"] = datetime.now(timezone.utc).date().isoformat()
        save(data)
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--check-links", action="store_true")
    parser.add_argument("--timeout", type=float, default=15)
    args = parser.parse_args()
    if args.timeout <= 0:
        parser.error("--timeout must be positive")
    try:
        return sync(args)
    except (ValueError, OSError) as exc:
        print(f"Sync failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

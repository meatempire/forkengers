"""Validate the bilingual catalog before publishing or contacting GitHub."""
import argparse
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data/projects.json"
REPO = re.compile(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def require(condition, message):
    if not condition:
        raise ValueError(message)


def fields(obj, names, path):
    require(isinstance(obj, dict), f"{path}: expected an object")
    for name in names.split():
        require(nonempty(obj.get(name)), f"{path}.{name}: expected non-empty text")


def validate(data):
    fields(data, "schemaVersion projectName projectNameZh tagline taglineZh lastUpdated", "catalog")
    require("starsSyncedAt" in data and (
        data["starsSyncedAt"] is None or nonempty(data["starsSyncedAt"])
    ), "starsSyncedAt: expected a date or null")
    pioneers = set()
    rows = data.get("pioneers")
    require(isinstance(rows, list) and rows, "pioneers: expected a non-empty array")
    for i, row in enumerate(rows):
        path = f"pioneers[{i}]"
        fields(row, "id name creator officialUrl tribute tributeZh", path)
        key = row["id"]
        require(re.fullmatch(r"[a-z0-9_-]+", key), f"{path}.id: invalid identifier")
        require(key not in pioneers, f"{path}.id: duplicate {key}")
        pioneers.add(key)
        url = row["officialUrl"]
        try:
            parts = urlsplit(url)
            valid = (url.startswith("https://") and parts.hostname and parts.username is None
                     and not re.search(r'[\s<>\\"]', url) and parts.port != 0)
        except ValueError:
            valid = False
        require(valid, f"{path}.officialUrl: expected https:// URL")

    categories, ids, repos = set(), set(), set()
    for group in ("categories", "projects"):
        rows = data.get(group)
        require(isinstance(rows, list) and rows, f"{group}: expected a non-empty array")
        for i, row in enumerate(rows):
            path = f"{group}[{i}]"
            fields(row, "id name", path)
            key = row["id"].casefold()
            require(re.fullmatch(r"[a-z0-9_-]+", key), f"{path}.id: invalid identifier")
            require(key not in ids, f"{path}.id: duplicate {key}")
            ids.add(key)
            if group == "categories":
                fields(row, "icon nameZh description descriptionZh", path)
                categories.add(row["id"])
                continue
            fields(row, "repo category pioneerId originalProject originalLimitation originalLimitationZh "
                   "breakthrough breakthroughZh language license installMethod "
                   "agentInstallNotes agentInstallNotesZh previewImage previewKind", path)
            require(row["pioneerId"] in pioneers, f"{path}.pioneerId: unknown {row['pioneerId']}")
            require(row["previewImage"].startswith("https://"), f"{path}.previewImage: expected https:// URL")
            require(row["previewKind"] in {"video", "gif", "screenshot", "og"},
                    f"{path}.previewKind: expected video, gif, screenshot, or og")
            for opt_url in ("previewVideo", "demoUrl"):
                if opt_url in row and row[opt_url] is not None:
                    require(nonempty(row[opt_url]) and row[opt_url].startswith("https://"),
                            f"{path}.{opt_url}: expected https:// URL")
            if row["previewKind"] == "video":
                require(bool(row.get("previewVideo") or row.get("demoUrl")),
                        f"{path}: previewKind 'video' requires previewVideo or demoUrl")
            repo = row["repo"].casefold()
            require(REPO.fullmatch(row["repo"]) and not {".", ".."}.intersection(repo.split("/")),
                    f"{path}.repo: expected owner/repo")
            require(repo not in repos, f"{path}.repo: duplicate {repo}")
            repos.add(repo)
            require(row["category"] in categories, f"{path}.category: unknown {row['category']}")
            for name in ("platforms", "hardware", "tags"):
                values = row.get(name)
                require(isinstance(values, list) and values and all(map(nonempty, values)),
                        f"{path}.{name}: expected a non-empty array of strings")
            require(type(row.get("featured")) is bool, f"{path}.featured: expected boolean")
            stars = row.get("stars", -1)
            require(stars is None or (type(stars) is int and stars >= 0),
                    f"{path}.stars: expected null or non-negative integer")
    return data


def public_catalog(data):
    """Adapt legacy copy for publication without editing the curated source."""
    def public_category(category):
        if "breaking vendor lock-in" not in category["description"]:
            return category
        return dict(category,
                    description="Open-source coding agents and workspaces inspired by Claude Code, Cursor, and Devin.",
                    descriptionZh="受 Claude Code、Cursor 和 Devin 启发的开源编程智能体与多智能体工作台。")

    def public_project(project):
        note = project["originalLimitation"]
        note = note.replace("opaque diffs and lock-in", "limited visibility into changes and limited portability")
        note = note.replace("single-provider lock-in", "reliance on a single provider")
        note = note.replace("cloud SDK lock-in", "relying on a cloud SDK")
        return dict(project, originalLimitation=note)

    return dict(data, categories=[public_category(c) for c in data["categories"]],
                projects=[public_project(p) for p in data["projects"]])


def published_bytes(data):
    return (json.dumps(public_catalog(data), ensure_ascii=False, indent=2) + "\n").encode()


def load(path=SOURCE):
    return validate(json.loads(path.read_bytes().decode("utf-8")))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=SOURCE)
    parser.add_argument("--check-generated", action="store_true")
    args = parser.parse_args()
    try:
        data = load(args.data)
        if args.check_generated:
            target = ROOT / "docs/data/projects.json"
            require(target.is_file() and target.read_bytes().replace(b"\r\n", b"\n") == published_bytes(data),
                    "docs/data/projects.json is missing or stale. Run python scripts/build_all.py")
        print(f"Valid: {len(data['projects'])} projects, {len(data['categories'])} categories, {len(data['pioneers'])} pioneers")
    except (ValueError, OSError) as exc:
        print(f"Validation failed: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

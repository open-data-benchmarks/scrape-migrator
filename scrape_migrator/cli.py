from __future__ import annotations
import argparse, json, sys
from pathlib import Path
from .core import migrate_snippet

def main() -> int:
    ap = argparse.ArgumentParser(prog="scrape-migrator")
    sub = ap.add_subparsers(dest="cmd")
    c = sub.add_parser("convert")
    c.add_argument("source")
    c.add_argument("--calls", type=int, default=50000)
    args = ap.parse_args()
    if args.cmd == "convert":
        raw = Path(args.source).read_text(encoding="utf-8") if args.source != "-" and Path(args.source).exists() else (sys.stdin.read() if args.source == "-" else args.source)
        print(json.dumps(migrate_snippet(raw, args.calls), indent=2))
        return 0
    ap.print_help()
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

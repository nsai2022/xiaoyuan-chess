"""Build only an isolated candidate from the exact audited public bundle."""
from pathlib import Path
from hashlib import sha256
from subprocess import run
from tempfile import TemporaryDirectory
import sys

here = Path(__file__).resolve().parent
base = here.parent / "wild-4f3483d4bc0f60b8.js"
if not base.exists():
    base = here.parent / "rc23" / "game.js"
if sha256(base.read_bytes()).hexdigest() != "4f3483d4bc0f60b8f0148ff3455797fbc254f2ab808e03ad917082ccef69470a":
    raise SystemExit("rc23 bundle changed. Review the new public head before integration.")
with TemporaryDirectory() as tmp:
    target = Path(tmp) / "fixture.js"
    target.write_bytes(base.read_bytes())
    run(["patch", "--batch", "--forward", "--fuzz=0", "-s", str(target)],
        input=(here / "integration.patch").read_bytes(), check=True, cwd=tmp)
    code = target.read_text(encoding="utf-8")
for name in ("ledger", "decide", "trade", "validate"):
    marker = "// include " + name + "\n"
    if code.count(marker) != 1:
        raise SystemExit(f"Missing or ambiguous insertion point for {name}")
    code = code.replace(marker, (here / (name + ".js")).read_text(encoding="utf-8"))
out = Path(sys.argv[1] if len(sys.argv) > 1 else "candidate/game.js")
if out.resolve() == base.resolve():
    raise SystemExit("Candidate output cannot replace the base bundle")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(code, encoding="utf-8")

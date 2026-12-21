#!/bin/sh
# Regenera data/curriculum.json, GEO_CURRICULUM.md y la tabla de CONTENT_STATUS.md (solo desarrollo).
set -e
D=$(cd "$(dirname "$0")" && pwd); R=$(cd "$D/../../.." && pwd)
python3 "$D/gen.py" "$R"
{ cat "$D/curriculum_head.md"; cat "$R/_gen_summary.md"; echo; echo "---"; echo; echo "## 7. Programa detallado por bloques y módulos"; cat "$R/_gen_detail.md"; cat "$D/curriculum_tail.md"; } > "$R/GEO_CURRICULUM.md"
python3 - "$R" <<'PY'
import sys,re
R=sys.argv[1]; p=f"{R}/CONTENT_STATUS.md"; s=open(p).read(); t=open(f"{R}/_gen_status.md").read()
s=re.sub(r"## Planificación detallada de lecciones\n\n.*?\n\n## ", "## Planificación detallada de lecciones\n\n"+t+"\n## ", s, flags=re.S)
m=open(f"{R}/_gen_modsum.md").read()
s=re.sub(r"## Resumen por módulo\n\n.*?\n\n", lambda _: "## Resumen por módulo\n\n"+m+"\n", s, count=1, flags=re.S)
open(p,"w").write(s)
PY
rm -f "$R"/_gen_*.md

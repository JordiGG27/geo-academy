import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from curriculum_data import BLOCKS, CUMULATIVE, LEVELS, STATUS
OUT = sys.argv[1]
SCALE = 0.8
def mins(h): return int(round(h*60*SCALE/5.0))*5
def fmt(m): return f"{m//60} h {m%60:02d} min" if m>=60 else f"{m} min"
def hh(m): return f"{m/60:.1f}".replace('.',',')

rows=[]; data={"blocks":[]}
for b in BLOCKS:
    jb={"id":b["id"],"title":b["title"],"modules":[]}
    for m in b["modules"]:
        jm={"id":m["id"],"code":f"M{m['id']:02d}","title":m["title"],"goal":m["goal"],"evalMinutes":int(m["eval"]*60),"lessons":[]}
        for i,l in enumerate(m["lessons"],1):
            t,p=mins(l[1]),mins(l[2])
            jm["lessons"].append({"code":f"{m['id']}.{i}","title":l[0],"theoryMinutes":t,"practiceMinutes":p,
                "level":LEVELS[l[3]],"topics":[x.strip() for x in l[4].split(';') if x.strip()],
                "interactive":l[5] or None,"status":("completa" if l[0] and STATUS.get(f"{m['id']}.{i}") else "planificada")})
        jm["theory"]=sum(x["theoryMinutes"] for x in jm["lessons"])
        jm["practice"]=sum(x["practiceMinutes"] for x in jm["lessons"])
        jb["modules"].append(jm)
    data["blocks"].append(jb)
data["cumulative"]=[{"title":t,"minutes":int(round(h*60))} for t,h in CUMULATIVE]
os.makedirs(f"{OUT}/data",exist_ok=True)
json.dump(data,open(f"{OUT}/data/curriculum.json","w"),ensure_ascii=False,indent=1)

T=P=E=0
summary=["| Bloque | Módulo | Lecciones | Teoría (h) | Práctica (h) | Evaluación (h) | Total (h) |","|---|---|---:|---:|---:|---:|---:|"]
for b in data["blocks"]:
    for m in b["modules"]:
        tot=m["theory"]+m["practice"]+m["evalMinutes"]
        T+=m["theory"];P+=m["practice"];E+=m["evalMinutes"]
        summary.append(f"| {b['id']} | M{m['id']:02d}. {m['title']} | {len(m['lessons'])} | {hh(m['theory'])} | {hh(m['practice'])} | {hh(m['evalMinutes'])} | {hh(tot)} |")
C=sum(c["minutes"] for c in data["cumulative"])
summary.append(f"| — | Evaluaciones acumulativas y examen final | — | — | — | {hh(C)} | {hh(C)} |")
E+=C
summary.append(f"| **Total** | | **{sum(len(m['lessons']) for b in data['blocks'] for m in b['modules'])}** | **{hh(T)}** | **{hh(P)}** | **{hh(E)}** | **{hh(T+P+E)}** |")
blocksum=["| Bloque | Horas |","|---|---:|"]
for b in data["blocks"]:
    blocksum.append(f"| {b['id']}. {b['title']} | {hh(sum(m['theory']+m['practice']+m['evalMinutes'] for m in b['modules']))} |")
open(f"{OUT}/_gen_summary.md","w").write("\n".join(summary)+"\n\n"+"\n".join(blocksum)+"\n")

det=[]
for b in data["blocks"]:
    det.append(f"\n## {b['id']} — {b['title'].upper()}\n")
    for m in b["modules"]:
        tot=m["theory"]+m["practice"]+m["evalMinutes"]
        det.append(f"### Módulo {m['id']}. {m['title']}\n")
        det.append(f"**Objetivo del módulo:** {m['goal']}\n")
        det.append(f"**Carga:** {hh(tot)} h (teoría {hh(m['theory'])} h · práctica {hh(m['practice'])} h · evaluación {hh(m['evalMinutes'])} h)\n")
        det.append("| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |")
        det.append("|---|---|---|---|---|---|")
        for l in m["lessons"]:
            d=l["theoryMinutes"]+l["practiceMinutes"]
            det.append(f"| {l['code']} | {l['title']} | {fmt(d)} (T {l['theoryMinutes']} / P {l['practiceMinutes']}) | {l['level']} | {'; '.join(l['topics']) or '—'} | {l['interactive'] or '—'} |")
        det.append("")
        if m["evalMinutes"]:
            det.append(f"**Evaluación del módulo M{m['id']:02d}:** {m['evalMinutes']} min. Ver especificación común en la sección «Sistema de evaluación».\n")
open(f"{OUT}/_gen_detail.md","w").write("\n".join(det))

st=["| Código | Lección | Duración | Interactivo | Estado | Fuentes verificadas | 26 secciones | Revisión |","|---|---|---|---|---|---|---|---|"]
for b in data["blocks"]:
    for m in b["modules"]:
        st.append(f"| **M{m['id']:02d}** | **{m['title']}** | | | | | | |")
        for l in m["lessons"]:
            stt = STATUS.get(l['code'], ("Planificada", "No", "0/26", "—"))
            st.append(f"| {l['code']} | {l['title']} | {fmt(l['theoryMinutes']+l['practiceMinutes'])} | {'Sí' if l['interactive'] else '—'} | {stt[0]} | {stt[1]} | {stt[2]} | {stt[3]} |")
        if m["evalMinutes"]:
            ex = os.path.exists(f"{OUT}/src/quizzes/exams/modulo-{m['id']:02d}.json")
            st.append(f"| M{m['id']:02d}-EV | Evaluación del módulo {m['id']} | {m['evalMinutes']} min | Sí | {'Completa' if ex else 'Planificada'} | {'Sí' if ex else 'No'} | — | {'2026-12-21' if ex else '—'} |")
open(f"{OUT}/_gen_status.md","w").write("\n".join(st)+"\n")

# Resumen por módulo
sm=["| Módulo | Lecciones | Completas | Evaluación | Estado |","|---|---:|---:|---|---|"]
for b in data["blocks"]:
    for m in b["modules"]:
        n=len(m["lessons"]); c=sum(1 for l in m["lessons"] if STATUS.get(l['code']))
        ex=os.path.exists(f"{OUT}/src/quizzes/exams/modulo-{m['id']:02d}.json")
        rub = not m["evalMinutes"]  # el módulo sin examen (20) se evalúa con la rúbrica del proyecto final
        est="Completo" if c==n and (ex or rub) else ("En desarrollo" if c else "Planificado")
        sm.append(f"| M{m['id']:02d}. {m['title']} | {n} | {c} | {'Rúbrica' if rub else 'Publicada' if ex else 'Planificada'} | {est} |")
open(f"{OUT}/_gen_modsum.md","w").write("\n".join(sm)+"\n")
print("T",T/60,"P",P/60,"E",E/60,"TOTAL",(T+P+E)/60)

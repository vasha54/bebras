#!/usr/bin/env python3
"""Genera el informe de organizacion de BebrasCuba 2026 (Edicion 5) en PDF.

Fuente de participantes: task.md (listado oficial de concursantes).
El PDF se produce con Chrome headless a partir de un HTML autocontenido.
"""

from __future__ import annotations

import subprocess
import unicodedata
from html import escape
from pathlib import Path

BASE = Path(__file__).resolve().parent
HTML_PATH = BASE / "organizacion.html"
PDF_PATH = BASE / "Organizacion_BebrasCuba2026.pdf"
CHROME = "google-chrome"

# (categoria, [(nombre, es_de_cardenas), ...]) en orden oficial de categoria.
CATEGORIES = [
    ("Peque", [
        ("Darianny de la Caridad Piloto Dorta", False),
        ("Yansiel Isla Bacallao", False),
        ("Ciann Noe Barrios Medina", False),
    ]),
    ("Benjamín", [
        ("Marco Peñate Hurtado", False),
        ("Anthony Williams Cardenas Bermúdez", False),
        ("Christian Alejandro Rodríguez Dueñas", False),
    ]),
    ("Cadete", [
        ("César Javier Pascual Ramírez", True),
        ("Sofía Valdés La Rosa", False),
        ("Samuel Peñate Hurtado", False),
        ("Félix Lázaro Suárez Feria", False),
        ("Jorge Emilio Socorro Zamora", False),
    ]),
    ("Junior", [
        ("Verónica Toledo Alfonso", False),
        ("Laritza Medina Cruzata", False),
        ("Isabela Reyes Montejo", False),
        ("Andrés David Becerra Alzugaray", False),
        ("Ronald Sotolongo Rosabal", False),
        ("Raydel Hernandez Amaro", False),
        ("Javier Jiménez Leiva", False),
        ("Gerardo Gutierrez Scull", False),
        ("Johamed González García", False),
        ("Gerardo David Almira García", False),
        ("César Yoel Hernández Amaro", True),
        ("Abel Eduardo Suarez Hernández", False),
    ]),
    ("Senior", [
        ("Diego Ernesto Acosta Castro", True),
        ("Daniel Eduardo Armas Torres", True),
        ("Jean Carlos Isla Bacallao", False),
        ("Leonardo Carmona Naranjo", False),
        ("Leomar Nuñez Hernández", False),
        ("Ángel Luis Hernández Rodríguez", False),
        ("Roynel Alejandro Guzmán Núñez", False),
        ("Gilberto Arencibia González", False),
        ("Ronelvys Fuentes Sánchez", False),
        ("Cesár Abraham Betancourt Pérez", False),
        ("Felix Noel Padrón Gutiérrez", False),
        ("Leinier Pérez Martínez", False),
    ]),
]

CAT_COLORS = {
    "Peque": ("#0b7a63", "#e0f4ee"),
    "Benjamín": ("#3f7d1d", "#e9f5de"),
    "Cadete": ("#a35c00", "#fdf1dd"),
    "Junior": ("#1e5aa8", "#e4eef9"),
    "Senior": ("#6d3f9e", "#efe8f8"),
}

DOMINGO = "10 de diciembre de 2026"

# Horario del evento (el concurso comienza 30 min despues de las 09:00).
PREP = ("09:00", "09:30")
BLOCK_TIMES = {
    1: ("09:30", "10:15"),
    2: ("10:30", "11:15"),
}
TRANSITION = ("10:15", "10:30")


def sort_key(name: str) -> str:
    return (
        unicodedata.normalize("NFKD", name)
        .encode("ascii", "ignore")
        .decode()
        .lower()
    )


def adjacent_pairs(indices: list[int]) -> int:
    ordered = sorted(indices)
    return sum(1 for a, b in zip(ordered, ordered[1:]) if b == a + 1)


def compute_best_partition():
    """Reparte categorias completas en dos bloques minimizando el maximo.

    Desempate: maximiza pares de categorias consecutivas en un mismo bloque y
    luego equilibra ambos bloques.
    """
    sizes = [len(students) for _, students in CATEGORIES]
    total = sum(sizes)
    n = len(CATEGORIES)
    best = None
    for mask in range(1, (1 << n) - 1):
        first = [i for i in range(n) if mask & (1 << i)]
        second = [i for i in range(n) if not mask & (1 << i)]
        size_first = sum(sizes[i] for i in first)
        size_second = total - size_first
        score = (
            max(size_first, size_second),
            -(adjacent_pairs(first) + adjacent_pairs(second)),
            abs(size_first - size_second),
        )
        if best is None or score < best[0]:
            best = (score, first, second)
    assert best is not None
    return best


def build_blocks():
    _, first, second = compute_best_partition()
    raw_blocks = [first, second]
    # Mantener como Bloque 1 el bloque con Cadete + Junior para no alterar
    # el horario ya acordado; el reparto optimo de categorias no cambia.
    raw_blocks.sort(
        key=lambda idx: (
            0 if any(CATEGORIES[i][0] == "Cadete" for i in idx) else 1,
            min(idx),
        )
    )

    blocks = []
    for number, indices in enumerate(raw_blocks, start=1):
        cats = [CATEGORIES[i] for i in sorted(indices)]
        pc = 1
        cat_blocks = []
        for cat_name, students in cats:
            ordered = sorted(students, key=lambda item: sort_key(item[0]))
            rows = []
            start_pc = pc
            for student_name, from_cardenas in ordered:
                rows.append((f"PC-{pc:02d}", student_name, from_cardenas))
                pc += 1
            end_pc = pc - 1
            cat_blocks.append({
                "name": cat_name,
                "rows": rows,
                "start_pc": f"PC-{start_pc:02d}",
                "end_pc": f"PC-{end_pc:02d}",
                "color": CAT_COLORS[cat_name][0],
                "bg": CAT_COLORS[cat_name][1],
            })
        blocks.append({
            "number": number,
            "cats": cat_blocks,
            "size": sum(len(cat["rows"]) for cat in cat_blocks),
            "computers": pc - 1,
            "start_pc": "PC-01",
            "end_pc": f"PC-{pc - 1:02d}",
        })
    return blocks


def chip(cat_name: str, count: int) -> str:
    color, bg = CAT_COLORS[cat_name]
    return (
        f'<span class="chip" style="color:{color};background:{bg};">'
        f"{escape(cat_name)} · {count}</span>"
    )


def block_card(block) -> str:
    accent = "#1e5aa8" if block["number"] == 1 else "#e8491d"
    start, end = BLOCK_TIMES[block["number"]]
    time_label = f"{start} – {end}"
    chips = "".join(chip(c["name"], len(c["rows"])) for c in block["cats"])
    return f"""
    <div class="block-card" style="border-top-color:{accent};">
      <div class="block-head">
        <span class="block-name" style="color:{accent};">Bloque {block['number']}</span>
        <span class="block-time">{time_label}</span>
      </div>
      <div class="block-stats"><strong>{block['size']}</strong> estudiantes · <strong>{block['computers']}</strong> computadoras</div>
      <div class="chips">{chips}</div>
      <div class="block-foot">Equipos: {block['start_pc']} a {block['end_pc']} · 45 min</div>
    </div>"""


def roster_card(cat) -> str:
    rows = []
    for pc, name, from_cardenas in cat["rows"]:
        badge = ' <span class="badge">Cárdenas</span>' if from_cardenas else ""
        rows.append(
            f'<tr><td class="pc">{pc}</td>'
            f"<td>{escape(name)}{badge}</td></tr>"
        )
    return f"""
    <section class="roster-card">
      <div class="roster-head">
        <span class="cat-pill" style="color:{cat['color']};background:{cat['bg']};">{escape(cat['name'])}</span>
        <span class="roster-meta">{len(cat['rows'])} estudiantes · {cat['start_pc']} a {cat['end_pc']}</span>
      </div>
      <table class="grid">
        <thead><tr><th class="pc">PC</th><th>Estudiante</th></tr></thead>
        <tbody>{''.join(rows)}</tbody>
      </table>
    </section>"""


def block_section(block) -> str:
    cat_names = " y ".join(c["name"] for c in block["cats"])
    start, end = BLOCK_TIMES[block["number"]]
    time_label = f"{start} – {end}"
    accent = "#1e5aa8" if block["number"] == 1 else "#e8491d"
    rosters = "".join(roster_card(c) for c in block["cats"])
    return f"""
  <section class="page-break">
    <div class="section-kicker" style="color:{accent};">Bloque {block['number']}</div>
    <h2>{escape(cat_names)}</h2>
    <p class="lead">{time_label} · {block['size']} estudiantes · computadoras {block['start_pc']} a {block['end_pc']} · 45 minutos</p>
    {rosters}
  </section>"""


CSS = """
@page { size: A4; margin: 15mm 14mm 17mm 14mm; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: 'Lato', 'Segoe UI', sans-serif;
  color: #1f2933; font-size: 10.2pt; line-height: 1.45;
}
.brand-row { display: flex; justify-content: space-between; align-items: baseline;
  border-bottom: 2px solid #e8491d; padding-bottom: 6px; }
.brand { font-weight: 700; letter-spacing: .09em; text-transform: uppercase;
  color: #1e5aa8; font-size: 9pt; }
.brand .dot { color: #e8491d; }
.issue { color: #7b8794; font-size: 8.3pt; }
h1 { font-size: 25pt; line-height: 1.12; margin: 16px 0 6px; color: #143a66; font-weight: 800; }
.subtitle { font-size: 11.3pt; color: #4b5a6a; margin: 0 0 4px; max-width: 165mm; }
h2 { font-size: 14.5pt; color: #143a66; margin: 18px 0 7px; font-weight: 800; }
.section-kicker { font-size: 8.5pt; letter-spacing: .12em; text-transform: uppercase;
  color: #e8491d; font-weight: 700; margin-top: 2px; }
.lead { color: #52606d; font-size: 9.8pt; margin: 0 0 10px; }
.metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0 4px; }
.metric { background: #f2f6fb; border: 1px solid #dbe6f3; border-radius: 8px; padding: 9px 12px 8px; }
.metric.accent { background: #fdf1ec; border-color: #f4c9ba; }
.metric .num { font-size: 20pt; font-weight: 800; color: #1e5aa8; line-height: 1; }
.metric.accent .num { color: #c33f16; }
.metric .lbl { font-size: 7.6pt; text-transform: uppercase; letter-spacing: .07em;
  color: #52606d; margin-top: 4px; }
.org { margin: 6px 0 2px; }
.org-root { width: fit-content; margin: 0 auto; background: #143a66; color: #fff;
  font-weight: 700; font-size: 9.6pt; border-radius: 7px; padding: 9px 18px; }
.org-lines { display: block; width: 100%; height: 46px; margin: 0; }
.org-blocks { display: flex; gap: 18px; }
.block-card { flex: 1; background: #fff; border: 1px solid #dbe2ea; border-top: 4px solid #1e5aa8;
  border-radius: 8px; padding: 11px 13px 10px; }
.block-head { display: flex; justify-content: space-between; align-items: baseline; }
.block-name { font-size: 12.5pt; font-weight: 800; }
.block-time { font-size: 8.5pt; color: #7b8794; font-weight: 700; }
.block-stats { font-size: 8.6pt; color: #52606d; margin: 2px 0 7px; }
.block-stats strong { color: #1f2933; }
.chips { display: flex; flex-wrap: wrap; gap: 5px; }
.chip, .cat-pill { border-radius: 999px; padding: 2.5px 9px; font-size: 8.2pt; font-weight: 700;
  display: inline-block; }
.block-foot { margin-top: 8px; padding-top: 6px; border-top: 1px dashed #d3dce6;
  font-size: 8.2pt; color: #52606d; }
table.grid { width: 100%; border-collapse: collapse; }
.table-block { margin-top: 8px; }
table.grid th { background: #143a66; color: #fff; font-size: 8pt; letter-spacing: .05em;
  text-transform: uppercase; text-align: left; padding: 5px 8px; }
table.grid td { padding: 4px 8px; border-bottom: .5pt solid #e2e8f0; font-size: 9.2pt; }
table.grid tbody tr:nth-child(even) td { background: #f7f9fc; }
table.grid th.pc, table.grid td.pc { width: 15mm; white-space: nowrap; }
table.grid td.pc { font-weight: 700; color: #1e5aa8; }
.tbl { width: 100%; border-collapse: collapse; margin-top: 4px; }
.tbl th { background: #143a66; color: #fff; font-size: 8.1pt; letter-spacing: .04em;
  text-transform: uppercase; text-align: left; padding: 6px 8px; }
.tbl td { padding: 5.5px 8px; border-bottom: .5pt solid #e2e8f0; font-size: 9.3pt; vertical-align: top; }
.tbl tr:nth-child(even) td { background: #f7f9fc; }
.tbl td.strong, .tbl .strong { font-weight: 700; }
.tbl .muted { color: #7b8794; }
.note { font-size: 8.4pt; color: #6b7785; margin: 8px 0 0; }
.page-break { break-before: page; }
.roster-card { margin: 0 0 12px; break-inside: avoid; }
.roster-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.cat-pill { font-size: 9.2pt; padding: 3px 11px; }
.roster-meta { font-size: 8.4pt; color: #7b8794; }
.badge { font-size: 7.2pt; font-weight: 700; color: #a35c00; background: #fdf1dd;
  border-radius: 999px; padding: 1px 7px; margin-left: 3px; white-space: nowrap; }
.catdot { display: inline-block; width: 7px; height: 7px; border-radius: 50%;
  margin-right: 6px; vertical-align: 1px; }
.check { margin: 4px 0 0; padding-left: 18px; }
.check li { margin: 0 0 7px; }
.check strong { color: #143a66; }
.callout { background: #f2f6fb; border-left: 4px solid #1e5aa8; border-radius: 0 7px 7px 0;
  padding: 10px 13px; margin: 14px 0 8px; break-inside: avoid; }
.callout-title { font-weight: 800; color: #143a66; font-size: 9.8pt; margin-bottom: 3px; }
.callout p { margin: 0; font-size: 9.2pt; }
.footer-note { margin-top: 14px; padding-top: 7px; border-top: .5pt solid #d9e2ec;
  font-size: 7.8pt; color: #8a94a3; }
"""


def build_html(blocks) -> str:
    total_students = sum(len(students) for _, students in CATEGORIES)
    total_pcs = max(block["computers"] for block in blocks)
    # Reparto estrictamente consecutivo de referencia: Peque+Benjamín+Cadete | Junior+Senior.
    consecutive_first = sum(len(CATEGORIES[i][1]) for i in range(3))
    consecutive_second = total_students - consecutive_first
    consecutive_max = max(consecutive_first, consecutive_second)
    half_students = f"{total_students / 2:.1f}".replace(".", ",")
    block1, block2 = blocks
    b1_names = " + ".join(c["name"] for c in block1["cats"])
    b2_names = " + ".join(c["name"] for c in block2["cats"])
    b1_counts = " · ".join(f"{c['name']} ({len(c['rows'])})" for c in block1["cats"])
    b2_counts = " · ".join(f"{c['name']} ({len(c['rows'])})" for c in block2["cats"])

    distribution_rows = ""
    for block, names, counts in (
        (block1, b1_names, b1_counts),
        (block2, b2_names, b2_counts),
    ):
        distribution_rows += f"""
      <tr>
        <td class="strong">Bloque {block['number']}</td>
        <td>{escape(names)}<br><span class="muted">{escape(counts)}</span></td>
        <td class="strong">{block['size']}</td>
        <td>{block['start_pc']} – {block['end_pc']} ({block['computers']})</td>
        <td>45 min</td>
      </tr>"""
    distribution_rows += f"""
      <tr>
        <td class="strong">Total</td>
        <td>5 categorías</td>
        <td class="strong">{total_students}</td>
        <td>{total_pcs} equipos (reutilizados)</td>
        <td>90 min</td>
      </tr>"""

    category_index = {
        c["name"]: (block, c) for block in blocks for c in block["cats"]
    }
    summary_rows = ""
    for cat_name, students in CATEGORIES:
        block, cat = category_index[cat_name]
        color = CAT_COLORS[cat_name][0]
        summary_rows += f"""
      <tr>
        <td><span class="catdot" style="background:{color};"></span><span class="strong">{escape(cat_name)}</span></td>
        <td>{len(students)}</td>
        <td>Bloque {block['number']}</td>
        <td>{cat['start_pc']} – {cat['end_pc']} ({len(students)})</td>
      </tr>"""
    summary_rows += f"""
      <tr>
        <td class="strong">Total</td>
        <td class="strong">{total_students}</td>
        <td>2 bloques</td>
        <td>{total_pcs} equipos (reutilizados)</td>
      </tr>"""

    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Organización de la competición — BebrasCuba 2026, Edición 5</title>
<meta name="author" content="BebrasCuba · Edición 5">
<meta name="description" content="Distribución de los {total_students} participantes en dos bloques de 45 minutos con el mínimo de computadoras.">
<style>{CSS}</style>
</head>
<body>

  <header class="masthead">
    <div class="brand-row">
      <div class="brand">BebrasCuba <span class="dot">·</span> 2026 <span class="dot">·</span> Edición 5</div>
      <div class="issue">Informe de organización · {DOMINGO}</div>
    </div>
    <h1>Organización de la competición</h1>
    <p class="subtitle">Distribución de los {total_students} participantes en dos bloques de 45 minutos, con el mínimo de computadoras.</p>
  </header>

  <div class="metrics">
    <div class="metric"><div class="num">{total_students}</div><div class="lbl">Participantes</div></div>
    <div class="metric"><div class="num">{len(CATEGORIES)}</div><div class="lbl">Categorías</div></div>
    <div class="metric"><div class="num">2</div><div class="lbl">Bloques de 45 min</div></div>
    <div class="metric accent"><div class="num">{max(block1['computers'], block2['computers'])}</div><div class="lbl">Computadoras como máximo</div></div>
  </div>

  <h2>Organigrama de la competición</h2>
  <div class="org">
    <div class="org-root">Competición · {total_students} concursantes · 5 categorías</div>
    <svg class="org-lines" viewBox="0 0 800 54" preserveAspectRatio="none" aria-hidden="true">
      <path d="M400 0 V16 H200 V54" fill="none" stroke="#9fb3c8" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
      <path d="M400 16 H600 V54" fill="none" stroke="#9fb3c8" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
    </svg>
    <div class="org-blocks">
      {block_card(block1)}
      {block_card(block2)}
    </div>
  </div>

  <h2>Distribución por bloques</h2>
  <table class="tbl">
    <thead>
      <tr><th>Bloque</th><th>Categorías</th><th>Concursantes</th><th>Computadoras</th><th>Duración</th></tr>
    </thead>
    <tbody>{distribution_rows}
    </tbody>
  </table>

  <h2>Horario propuesto</h2>
  <table class="tbl">
    <thead><tr><th>Momento</th><th>Horario</th><th>Actividad</th><th>Duración</th></tr></thead>
    <tbody>
      <tr><td class="strong">Preparación</td><td>{PREP[0]} – {PREP[1]}</td><td>Apertura del local, encendido y verificación de los equipos</td><td>30 min</td></tr>
      <tr><td class="strong">Bloque 1</td><td>{BLOCK_TIMES[1][0]} – {BLOCK_TIMES[1][1]}</td><td>{escape(b1_names)} compiten</td><td>45 min</td></tr>
      <tr><td class="strong">Transición</td><td>{TRANSITION[0]} – {TRANSITION[1]}</td><td>Cierre de sesión, limpieza de equipos y verificación</td><td>15 min</td></tr>
      <tr><td class="strong">Bloque 2</td><td>{BLOCK_TIMES[2][0]} – {BLOCK_TIMES[2][1]}</td><td>{escape(b2_names)} compiten</td><td>45 min</td></tr>
    </tbody>
  </table>
  <p class="note">El concurso comienza a las {BLOCK_TIMES[1][0]}: los 30 minutos previos se reservan para la preparación del local. Horario de referencia, ajustable a la disponibilidad de la sede. La duración de cada bloque es fija: 45 minutos por estudiante. Los equipos se reutilizan en el bloque siguiente tras el cierre de sesión.</p>
{block_section(block1)}
{block_section(block2)}

  <section class="page-break">
    <div class="section-kicker">Resumen</div>
    <h2>Vista rápida por categoría</h2>
    <table class="tbl">
      <thead><tr><th>Categoría</th><th>Estudiantes</th><th>Bloque</th><th>Equipos asignados</th></tr></thead>
      <tbody>{summary_rows}
      </tbody>
    </table>

    <div class="section-kicker" style="margin-top:20px;">Criterios</div>
    <h2>Reglas y verificación de la distribución</h2>
    <ul class="check">
      <li><strong>Cada categoría, en un solo bloque.</strong> Ninguna categoría se reparte entre bloques: los estudiantes de un mismo nivel compiten bajo las mismas condiciones y con el mismo conjunto de tareas.</li>
      <li><strong>Una computadora por estudiante.</strong> La asignación nominal (PC-01, PC-02, …) da a cada concursante un puesto fijo dentro de su bloque.</li>
      <li><strong>Mínimo de computadoras.</strong> Con dos bloques secuenciales se necesitan al menos {total_students} ÷ 2 = {half_students} → {total_pcs} equipos. La distribución propuesta usa exactamente {total_pcs}, por lo que es óptima.</li>
      <li><strong>Categorías consecutivas.</strong> Se agruparon Cadete–Junior en el Bloque 1 y Peque–Benjamín en el Bloque 2. Mantener Senior junto a Peque y Benjamín es consecuencia de la restricción de mínimos.</li>
    </ul>

    <div class="callout">
      <div class="callout-title">Si se priorizara la continuidad total de categorías</div>
      <p>Una distribución estrictamente consecutiva — Peque, Benjamín y Cadete ({consecutive_first} estudiantes) en un bloque; Junior y Senior ({consecutive_second}) en el otro — requeriría {consecutive_max} computadoras, {consecutive_max - total_pcs} más que la solución óptima. Como el objetivo principal es minimizar los equipos, se adopta la distribución de {total_pcs}.</p>
    </div>

    <p class="note">Los participantes señalados con la etiqueta «Cárdenas» provienen de ese municipio; su categoría y bloque no cambian. Los nombres aparecen en orden alfabético dentro de cada categoría; la asignación de equipos es independiente de ese orden.</p>

    <div class="footer-note">BebrasCuba 2026 · Edición 5 — Informe de organización de la competición · Elaborado el {DOMINGO}</div>
  </section>

</body>
</html>
"""


def main() -> None:
    blocks = build_blocks()
    html = build_html(blocks)
    HTML_PATH.write_text(html, encoding="utf-8")

    subprocess.run(
        [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={PDF_PATH}",
            HTML_PATH.as_uri(),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    print(f"HTML: {HTML_PATH}")
    print(f"PDF:  {PDF_PATH}")
    for block in blocks:
        cats = ", ".join(f"{c['name']} ({len(c['rows'])})" for c in block["cats"])
        print(f"  Bloque {block['number']}: {block['size']} estudiantes, "
              f"{block['computers']} computadoras ({cats})")


if __name__ == "__main__":
    main()

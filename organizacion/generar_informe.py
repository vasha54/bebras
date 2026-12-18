#!/usr/bin/env python3
"""Genera el informe de organizacion de BebrasCuba 2026 (Edicion 5) en PDF.

Fuente de participantes: task_organizacion.md (listado oficial de concursantes).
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

# (categoria, [(nombre, es_de_cardenas, tiene_pc), ...]) en orden oficial.
# Los estudiantes de Cárdenas compiten online desde su municipio y no ocupan
# mesa ni equipo en la sede. "tiene_pc" indica que el estudiante puede aportar
# su propio equipo para el concurso presencial.
CATEGORIES = [
    ("Peque", [
        ("Darianny de la Caridad Piloto Dorta", False, False),
        ("Yansiel Isla Bacallao", False, False),
        ("Ciann Noe Barrios Medina", False, False),
    ]),
    ("Benjamín", [
        ("Marco Peñate Hurtado", False, True),
        ("Anthony Williams Cardenas Bermúdez", False, False),
        ("Christian Alejandro Rodríguez Dueñas", False, False),
    ]),
    ("Cadete", [
        ("César Javier Pascual Ramírez", True, False),
        ("Sofía Valdés La Rosa", False, False),
        ("Samuel Peñate Hurtado", False, False),
        ("Félix Lázaro Suárez Feria", False, False),
        ("Jorge Emilio Socorro Zamora", False, False),
    ]),
    ("Junior", [
        ("Verónica Toledo Alfonso", False, True),
        ("Laritza Medina Cruzata", False, True),
        ("Isabela Reyes Montejo", False, False),
        ("Andrés David Becerra Alzugaray", False, True),
        ("Ronald Sotolongo Rosabal", False, True),
        ("Raydel Hernandez Amaro", False, True),
        ("Javier Jiménez Leiva", False, True),
        ("Gerardo Gutierrez Scull", False, True),
        ("Johamed González García", False, True),
        ("Gerardo David Almira García", False, True),
        ("César Yoel Hernández Amaro", True, False),
        ("Abel Eduardo Suarez Hernández", False, True),
    ]),
    ("Senior", [
        ("Diego Ernesto Acosta Castro", True, False),
        ("Daniel Eduardo Armas Torres", True, False),
        ("Jean Carlos Isla Bacallao", False, True),
        ("Leonardo Carmona Naranjo", False, True),
        ("Leomar Nuñez Hernández", False, True),
        ("Ángel Luis Hernández Rodríguez", False, False),
        ("Roynel Alejandro Guzmán Núñez", False, True),
        ("Gilberto Arencibia González", False, True),
        ("Ronelvys Fuentes Sánchez", False, True),
        ("Cesár Abraham Betancourt Pérez", False, True),
        ("Felix Noel Padrón Gutiérrez", False, True),
        ("Leinier Pérez Martínez", False, False),
    ]),
]

CAT_COLORS = {
    "Peque": ("#0b7a63", "#e0f4ee"),
    "Benjamín": ("#3f7d1d", "#e9f5de"),
    "Cadete": ("#a35c00", "#fdf1dd"),
    "Junior": ("#1e5aa8", "#e4eef9"),
    "Senior": ("#6d3f9e", "#efe8f8"),
}

FECHA_INFORME = "14 de diciembre de 2026"
FECHA_EVENTO = "6 de enero de 2027"
DIA_EVENTO = "miércoles"
SEDE = "Biblioteca Infantil «Gener del Monte»"
SALA = "Sala de Artes"

# Horario del evento: hora propuesta 09:00; el concurso comienza 30 min despues
# para reservar la preparacion del local.
PREP = ("09:00", "09:30")
BLOCK_TIMES = {
    1: ("09:30", "10:15"),
    2: ("10:30", "11:15"),
}
TRANSITION = ("10:15", "10:30")

# Coordenadas (fila; columna): dos columnas de tres filas.
# Las mesas T1 (1;1), T4 (2;2) y T5 (3;1) estan rotadas 90 grados.
TABLES = {
    1: {"row": 1, "col": 1, "rotated": True},
    2: {"row": 1, "col": 2, "rotated": False},
    3: {"row": 2, "col": 1, "rotated": False},
    4: {"row": 2, "col": 2, "rotated": True},
    5: {"row": 3, "col": 1, "rotated": True},
    6: {"row": 3, "col": 2, "rotated": False},
}
SEAT_LETTERS = ("A", "B", "C", "D")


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

    El objetivo es la carga presencial, porque los estudiantes de Cárdenas
    compiten online y no ocupan mesas ni equipos en la sede. Desempate:
    maximiza pares de categorias consecutivas en un mismo bloque y luego
    equilibra ambos bloques.
    """
    sizes = [
        sum(1 for _, online, _ in students if not online)
        for _, students in CATEGORIES
    ]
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
        cat_blocks = []
        for cat_name, students in cats:
            ordered = sorted(students, key=lambda item: sort_key(item[0]))
            rows = [
                {
                    "name": student_name,
                    "online": from_cardenas,
                    "has_pc": has_pc,
                }
                for student_name, from_cardenas, has_pc in ordered
            ]
            cat_blocks.append({
                "name": cat_name,
                "rows": rows,
                "total": len(rows),
                "in_person": sum(1 for row in rows if not row["online"]),
                "online": sum(1 for row in rows if row["online"]),
                "owners": sum(
                    1 for row in rows if not row["online"] and row["has_pc"]
                ),
                "borrowers": sum(
                    1 for row in rows if not row["online"] and not row["has_pc"]
                ),
                "color": CAT_COLORS[cat_name][0],
                "bg": CAT_COLORS[cat_name][1],
            })
        blocks.append({
            "number": number,
            "cats": cat_blocks,
            "size": sum(cat["total"] for cat in cat_blocks),
            "in_person": sum(cat["in_person"] for cat in cat_blocks),
            "online": sum(cat["online"] for cat in cat_blocks),
            "owners": sum(cat["owners"] for cat in cat_blocks),
            "borrowers": sum(cat["borrowers"] for cat in cat_blocks),
        })
    return blocks


def build_seating(blocks):
    """Asigna estudiantes presenciales a mesas y asientos.

    Cada categoria empieza en una mesa nueva para mantener juntas a las
    personas de la misma categoria. Los estudiantes online no ocupan mesa.
    """
    seating = {}
    for block in blocks:
        tables = {
            number: {letter: None for letter in SEAT_LETTERS}
            for number in TABLES
        }
        lookup = {}
        occupants = []
        table_number = 1
        for cat_index, cat in enumerate(block["cats"]):
            if cat_index > 0:
                table_number += 1
            seat_index = 0
            for row in cat["rows"]:
                if row["online"]:
                    lookup[row["name"]] = None
                    continue
                if seat_index > 0 and seat_index % 4 == 0:
                    table_number += 1
                if table_number > len(TABLES):
                    raise RuntimeError("No hay mesas suficientes para la distribucion.")
                seat = SEAT_LETTERS[seat_index % 4]
                occupant = {
                    "category": cat["name"],
                    "name": row["name"],
                    "online": False,
                    "has_pc": row["has_pc"],
                    "table": table_number,
                    "seat": seat,
                    "block": block["number"],
                    "equipment_id": None,
                    "lender": None,
                    "borrower": None,
                }
                tables[table_number][seat] = occupant
                occupants.append(occupant)
                lookup[row["name"]] = (table_number, seat)
                seat_index += 1
        seating[block["number"]] = {
            "tables": tables,
            "lookup": lookup,
            "occupants": occupants,
        }
    return seating


def table_distance(a, b) -> int:
    ta, tb = TABLES[a["table"]], TABLES[b["table"]]
    return abs(ta["row"] - tb["row"]) + abs(ta["col"] - tb["col"])


def build_equipment(blocks, seating):
    """Asigna identificadores a los equipos y parea prestamos entre bloques.

    Cada estudiante con PC conserva su equipo en su bloque. Los estudiantes
    sin PC reciben en prestamo el equipo de un estudiante del bloque contrario;
    se elige el dueno mas cercano en el plano para reducir el traslado.
    """
    equipment = []
    for block in blocks:
        for occupant in seating[block["number"]]["occupants"]:
            if occupant["has_pc"]:
                equipment.append(occupant)

    for index, owner in enumerate(equipment, start=1):
        owner["equipment_id"] = f"E-{index:02d}"

    pairs = []
    for block in blocks:
        other = blocks[1] if block["number"] == 1 else blocks[0]
        borrowers = [
            occupant
            for occupant in seating[block["number"]]["occupants"]
            if not occupant["has_pc"]
        ]
        for borrower in borrowers:
            candidates = [
                occupant
                for occupant in seating[other["number"]]["occupants"]
                if occupant["has_pc"] and occupant["borrower"] is None
            ]
            if not candidates:
                raise RuntimeError(
                    "No hay equipos suficientes para cubrir a los estudiantes sin PC."
                )
            candidates.sort(
                key=lambda owner: (
                    table_distance(owner, borrower),
                    owner["table"],
                    SEAT_LETTERS.index(owner["seat"]),
                )
            )
            owner = candidates[0]
            owner["borrower"] = borrower
            borrower["lender"] = owner
            borrower["equipment_id"] = owner["equipment_id"]
            pairs.append({"owner": owner, "borrower": borrower})

    pairs.sort(
        key=lambda pair: (
            pair["borrower"]["block"],
            pair["borrower"]["table"],
            SEAT_LETTERS.index(pair["borrower"]["seat"]),
        )
    )
    return {"equipment": equipment, "pairs": pairs}


def table_range(block_number: int, cat, seating) -> str:
    tables = sorted({
        seating[block_number]["lookup"][row["name"]][0]
        for row in cat["rows"]
        if not row["online"] and seating[block_number]["lookup"].get(row["name"])
    })
    if not tables:
        return "—"
    if len(tables) == 1:
        return f"T{tables[0]}"
    return f"T{tables[0]}–T{tables[-1]}"


def block_table_span(block, seating) -> str:
    tables = sorted({occupant["table"] for occupant in seating[block["number"]]["occupants"]})
    if not tables:
        return "—"
    if len(tables) == 1:
        return f"T{tables[0]}"
    return f"T{tables[0]}–T{tables[-1]}"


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
    chips = "".join(chip(c["name"], c["total"]) for c in block["cats"])
    return f"""
    <div class="block-card" style="border-top-color:{accent};">
      <div class="block-head">
        <span class="block-name" style="color:{accent};">Bloque {block['number']}</span>
        <span class="block-time">{time_label}</span>
      </div>
      <div class="block-stats"><strong>{block['size']}</strong> participantes · <strong>{block['in_person']}</strong> en sede · <strong>{block['online']}</strong> online</div>
      <div class="chips">{chips}</div>
      <div class="block-foot">{block['in_person']} equipos en uso: {block['owners']} propios + {block['borrowers']} prestados · 45 min</div>
    </div>"""


def block_map_svg(block, seating) -> str:
    block_seating = seating[block["number"]]
    row_y = {1: 170, 2: 370, 3: 570}
    col_x = {1: 230, 2: 530}
    parts = [
        '<svg class="map-svg" viewBox="0 0 760 690" role="img" '
        f'aria-label="Plano de mesas del bloque {block["number"]}" '
        'font-family="Lato, Segoe UI, sans-serif">',
        '<rect x="18" y="18" width="724" height="654" rx="14" '
        'fill="#fbfcfe" stroke="#dbe2ea"/>',
        '<text x="380" y="44" text-anchor="middle" font-size="12" '
        'font-weight="700" fill="#143a66">FRENTE · Pizarrón / Profesor ayudante</text>',
        '<line x1="380" y1="64" x2="380" y2="660" stroke="#cbd5e1" '
        'stroke-width="1.5" stroke-dasharray="7 7"/>',
        '<text x="392" y="82" font-size="9" fill="#7b8794">Pasillo central</text>',
    ]
    for number, table in TABLES.items():
        cx = col_x[table["col"]]
        cy = row_y[table["row"]]
        rotated = table["rotated"]
        rect_w, rect_h = (64, 134) if rotated else (134, 64)
        occupants = block_seating["tables"][number]
        categories = []
        for occupant in occupants.values():
            if occupant and occupant["category"] not in categories:
                categories.append(occupant["category"])
        used = sum(1 for occupant in occupants.values() if occupant)
        if not categories:
            stroke = "#cbd5e1"
            table_dash = ' stroke-dasharray="6 4"'
            label_color = "#7b8794"
            sub = "Libre"
        elif len(categories) == 1:
            stroke, _ = CAT_COLORS[categories[0]]
            table_dash = ""
            label_color = stroke
            sub = f"{categories[0]} · {used}/4"
        else:
            stroke = "#7b8794"
            table_dash = ""
            label_color = stroke
            sub = f"Mixta · {used}/4"
        parts.append("<g>")
        parts.append(
            f'<rect x="{cx - rect_w / 2:.0f}" y="{cy - rect_h / 2:.0f}" '
            f'width="{rect_w}" height="{rect_h}" rx="10" fill="#ffffff" '
            f'stroke="{stroke}" stroke-width="2"{table_dash}/>'
        )
        parts.append(
            f'<text x="{cx}" y="{cy - 2}" text-anchor="middle" font-size="15" '
            f'font-weight="800" fill="{label_color}">T{number}</text>'
        )
        parts.append(
            f'<text x="{cx}" y="{cy + 14}" text-anchor="middle" font-size="8.5" '
            f'fill="#52606d">{escape(sub)}</text>'
        )
        if rotated:
            positions = {
                "A": (0, -86), "B": (54, 0),
                "C": (0, 86), "D": (-54, 0),
            }
        else:
            positions = {
                "A": (0, -54), "B": (86, 0),
                "C": (0, 54), "D": (-86, 0),
            }
        for letter, (dx, dy) in positions.items():
            occupant = occupants[letter]
            if occupant:
                color, bg = CAT_COLORS[occupant["category"]]
                seat_fill, seat_stroke, seat_dash, seat_text = bg, color, "", color
            else:
                seat_fill, seat_stroke = "#ffffff", "#cbd5e1"
                seat_dash, seat_text = ' stroke-dasharray="3 3"', "#94a3b8"
            parts.append(
                f'<circle cx="{cx + dx}" cy="{cy + dy}" r="11" '
                f'fill="{seat_fill}" stroke="{seat_stroke}" '
                f'stroke-width="1.8"{seat_dash}/>'
            )
            parts.append(
                f'<text x="{cx + dx}" y="{cy + dy + 3}" text-anchor="middle" '
                f'font-size="8" font-weight="700" fill="{seat_text}">{letter}</text>'
            )
        parts.append("</g>")
    parts.append("</svg>")
    return "".join(parts)


def table_grid(block, seating) -> str:
    block_seating = seating[block["number"]]
    rows = []
    for number, table in TABLES.items():
        cells = []
        for letter in SEAT_LETTERS:
            occupant = block_seating["tables"][number][letter]
            if occupant:
                color, _ = CAT_COLORS[occupant["category"]]
                if occupant["has_pc"]:
                    badge = ""
                    equipment = f'{occupant["equipment_id"]} · PC propia'
                else:
                    lender = occupant["lender"]
                    badge = ' <span class="badge nopc">PC prestada</span>'
                    equipment = (
                        f'{occupant["equipment_id"]} · de '
                        f'{escape(lender["name"])} (B{lender["block"]})'
                    )
                cells.append(
                    f'<td class="seat-cell" style="border-left-color:{color};">'
                    f'<strong>{escape(occupant["name"])}{badge}</strong>'
                    f'<span class="seat-meta">{escape(occupant["category"])} · {equipment}</span>'
                    f"</td>"
                )
            else:
                cells.append('<td class="seat-cell is-empty">Libre</td>')
        position = f"Fila {table['row']} · Columna {table['col']}"
        rotation = "Rotada 90°" if table["rotated"] else "Normal"
        rows.append(
            f'<tr><td class="mesa-cell"><strong>T{number}</strong>'
            f'<span class="seat-meta">{position}<br>{rotation}</span></td>'
            f'{"".join(cells)}</tr>'
        )
    return f"""
    <table class="seats">
      <thead><tr><th class="mesa-cell">Mesa</th><th>Asiento A</th><th>Asiento B</th><th>Asiento C</th><th>Asiento D</th></tr></thead>
      <tbody>{''.join(rows)}</tbody>
    </table>"""


def block_section(block, seating) -> str:
    cat_names = " y ".join(c["name"] for c in block["cats"])
    start, end = BLOCK_TIMES[block["number"]]
    time_label = f"{start} – {end}"
    accent = "#1e5aa8" if block["number"] == 1 else "#e8491d"
    map_svg = block_map_svg(block, seating)
    grid = table_grid(block, seating)
    online = [
        f"{escape(row['name'])} ({escape(cat['name'])})"
        for cat in block["cats"]
        for row in cat["rows"]
        if row["online"]
    ]
    online_note = ""
    if online:
        online_note = f"""
    <div class="online-note">
      <span class="online-title">Participantes online desde Cárdenas</span>
      <p>{' · '.join(online)}. Compiten de forma remota y no ocupan mesa ni equipo en la sede.</p>
    </div>"""
    return f"""
  <section class="page-break">
    <div class="section-kicker" style="color:{accent};">Bloque {block['number']}</div>
    <h2>{escape(cat_names)}</h2>
    <p class="lead">{time_label} · {block['size']} participantes ({block['in_person']} en sede + {block['online']} online) · {block['in_person']} equipos en uso · 45 minutos</p>
    <figure class="map-figure">
      {map_svg}
      <figcaption class="map-caption">Plano del Bloque {block['number']}: el color indica la categoría; los asientos vacíos tienen línea discontinua. T1, T4 y T5 están rotadas 90°.</figcaption>
    </figure>
    <h3 class="subhead">Ubicación por mesa y asiento</h3>
    {grid}
    {online_note}
  </section>"""


def location(occupant) -> str:
    return f"B{occupant['block']} · T{occupant['table']}{occupant['seat']}"


def transfer_label(owner, borrower) -> str:
    distance = table_distance(owner, borrower)
    if distance == 0:
        return "Misma mesa"
    if distance == 1:
        return "Mesa contigua"
    return f"A {distance} mesas"


def equipment_section(equipment_plan) -> str:
    pairs = equipment_plan["pairs"]
    equipment = equipment_plan["equipment"]
    shared_ids = {pair["owner"]["equipment_id"] for pair in pairs}
    unshared = [
        owner for owner in equipment if owner["equipment_id"] not in shared_ids
    ]

    pair_rows = ""
    for pair in pairs:
        owner = pair["owner"]
        borrower = pair["borrower"]
        pair_rows += f"""
      <tr>
        <td class="strong">{owner['equipment_id']}</td>
        <td>{escape(owner['name'])}<br><span class="muted">{escape(owner['category'])}</span></td>
        <td>{location(owner)}</td>
        <td>{escape(borrower['name'])}<br><span class="muted">{escape(borrower['category'])}</span></td>
        <td>{location(borrower)}</td>
        <td>{transfer_label(owner, borrower)}</td>
      </tr>"""

    unshared_items = " · ".join(
        f"{owner['equipment_id']} {escape(owner['name'])} ({location(owner)})"
        for owner in unshared
    )

    return f"""
  <section class="page-break">
    <div class="section-kicker">Equipos</div>
    <h2>Pareo de equipos entre bloques</h2>
    <p class="lead">Los estudiantes sin PC reciben en préstamo el equipo de un estudiante del bloque contrario. Se priorizó la mesa más cercana para reducir el traslado entre mesas.</p>
    <table class="tbl">
      <thead><tr><th>Equipo</th><th>Dueño</th><th>Ubicación</th><th>Receptor</th><th>Ubicación</th><th>Traslado</th></tr></thead>
      <tbody>{pair_rows}
      </tbody>
    </table>
    <p class="note">La tabla muestra primero los préstamos que se usan en el Bloque 1 y luego los del Bloque 2.</p>

    <div class="callout">
      <div class="callout-title">Cobertura de equipos</div>
      <p>Se usan {len(equipment)} equipos aportados por los concursantes presenciales: {len(pairs)} se comparten entre bloques y {len(unshared)} se usan solo en el bloque de su dueño. No se requieren equipos adicionales de la sede. Si algún estudiante no trae su equipo, la sede debe cubrir esa ausencia.</p>
    </div>

    <h3 class="subhead">Equipos que no se comparten</h3>
    <p class="note">{unshared_items}.</p>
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
h1 { font-size: 24pt; line-height: 1.12; margin: 10px 0 5px; color: #143a66; font-weight: 800; }
.subtitle { font-size: 11pt; color: #4b5a6a; margin: 0 0 4px; max-width: 168mm; }
h2 { font-size: 14pt; color: #143a66; margin: 13px 0 6px; font-weight: 800; }
.section-kicker { font-size: 8.5pt; letter-spacing: .12em; text-transform: uppercase;
  color: #e8491d; font-weight: 700; margin-top: 2px; }
.lead { color: #52606d; font-size: 9.8pt; margin: 0 0 8px; }
.metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; margin: 12px 0 4px; }
.metric { background: #f2f6fb; border: 1px solid #dbe6f3; border-radius: 8px; padding: 9px 10px 8px; }
.metric.accent { background: #fdf1ec; border-color: #f4c9ba; }
.metric .num { font-size: 20pt; font-weight: 800; color: #1e5aa8; line-height: 1; }
.metric.accent .num { color: #c33f16; }
.metric .lbl { font-size: 7.4pt; text-transform: uppercase; letter-spacing: .06em;
  color: #52606d; margin-top: 4px; }
.event-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin: 8px 0 2px; }
.event-item { background: #ffffff; border: 1px solid #dbe2ea; border-radius: 8px; padding: 8px 10px; }
.event-item .k { font-size: 7.2pt; text-transform: uppercase; letter-spacing: .08em;
  color: #7b8794; font-weight: 700; }
.event-item .v { font-size: 9.2pt; font-weight: 700; color: #143a66; margin-top: 2px; }
.org { margin: 6px 0 2px; }
.org-root { width: fit-content; margin: 0 auto; background: #143a66; color: #fff;
  font-weight: 700; font-size: 9.6pt; border-radius: 7px; padding: 9px 18px; }
.org-lines { display: block; width: 100%; height: 40px; margin: 0; }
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
.tbl td { padding: 5px 8px; border-bottom: .5pt solid #e2e8f0; font-size: 9.3pt; vertical-align: top; }
.tbl tr:nth-child(even) td { background: #f7f9fc; }
.tbl td.strong, .tbl .strong { font-weight: 700; }
.tbl .muted { color: #7b8794; }
.note { font-size: 8.4pt; color: #6b7785; margin: 8px 0 0; }
.page-break { break-before: page; }
.map-figure { margin: 5px 0 2px; break-inside: avoid; }
.map-svg { display: block; width: 100%; height: auto; max-height: 104mm; margin: 0 auto; }
.map-caption { font-size: 7.8pt; color: #6b7785; text-align: center; margin: 2px 0 4px; }
.subhead { font-size: 10pt; color: #143a66; font-weight: 800; margin: 6px 0 3px; }
.page-break h2 { margin-top: 6px; margin-bottom: 4px; }
.page-break .lead { margin-bottom: 4px; }
table.seats { width: 100%; border-collapse: collapse; margin-top: 2px; break-inside: avoid; }
table.seats th { background: #143a66; color: #fff; font-size: 7.4pt; letter-spacing: .04em;
  text-transform: uppercase; text-align: left; padding: 3px 5px; }
table.seats td { padding: 3px 5px; border-bottom: .5pt solid #e2e8f0; vertical-align: top; }
table.seats tr:nth-child(even) td { background: #f7f9fc; }
table.seats .mesa-cell { width: 30mm; }
table.seats .seat-cell { border-left: 3px solid #cbd5e1; font-size: 7.8pt; }
table.seats .seat-cell strong { display: block; font-size: 8.2pt; line-height: 1.22; }
table.seats .seat-cell .seat-meta { display: block; margin-top: 1px; color: #7b8794; font-size: 7pt; }
table.seats .seat-cell.is-empty { color: #94a3b8; font-style: italic; }
.seat-meta { display: block; color: #7b8794; font-size: 7.6pt; margin-top: 2px; }
table.grid td.seat { width: 20mm; white-space: nowrap; font-size: 8.6pt; color: #52606d; }
.roster-card { margin: 0 0 12px; break-inside: avoid; }
.roster-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.cat-pill { font-size: 9.2pt; padding: 3px 11px; }
.roster-meta { font-size: 8.4pt; color: #7b8794; }
.badge { font-size: 7.2pt; font-weight: 700; color: #a35c00; background: #fdf1dd;
  border-radius: 999px; padding: 1px 7px; margin-left: 3px; white-space: nowrap; }
.badge.pc { color: #0b7a63; background: #e0f4ee; }
.badge.nopc { color: #1e5aa8; background: #e4eef9; }
.badge.online { color: #6d3f9e; background: #efe8f8; }
.online-note { background: #f7f4fb; border-left: 4px solid #6d3f9e; border-radius: 0 7px 7px 0;
  padding: 8px 11px; margin: 10px 0 4px; break-inside: avoid; }
.online-title { display: block; font-weight: 800; color: #5b2f86; font-size: 8.8pt; margin-bottom: 2px; }
.online-note p { margin: 0; font-size: 8.4pt; color: #4b5a6a; }
.tbl.compact th { font-size: 7.8pt; padding: 5px 6px; }
.tbl.compact td { font-size: 8.4pt; padding: 4px 6px; }
.catdot { display: inline-block; width: 7px; height: 7px; border-radius: 50%;
  margin-right: 6px; vertical-align: 1px; }
.check { margin: 4px 0 0; padding-left: 18px; }
.check li { margin: 0 0 7px; }
.check strong { color: #143a66; }
.callout { background: #f2f6fb; border-left: 4px solid #1e5aa8; border-radius: 0 7px 7px 0;
  padding: 10px 13px; margin: 14px 0 8px; break-inside: avoid; }
.callout-title { font-weight: 800; color: #143a66; font-size: 9.8pt; margin-bottom: 3px; }
.callout p { margin: 0; font-size: 9.2pt; }
.callout.warning { background: #fff7ed; border-left-color: #c2410c; }
.callout.warning .callout-title { color: #9a3412; }
.footer-note { margin-top: 14px; padding-top: 7px; border-top: .5pt solid #d9e2ec;
  font-size: 7.8pt; color: #8a94a3; }
"""


def build_html(blocks, seating, equipment_plan) -> str:
    total_students = sum(len(students) for _, students in CATEGORIES)
    total_in_person = sum(
        1
        for _, students in CATEGORIES
        for _, online, _ in students
        if not online
    )
    total_online = total_students - total_in_person
    total_equipment = len(equipment_plan["equipment"])
    total_pairs = len(equipment_plan["pairs"])
    total_unshared = total_equipment - total_pairs
    block1, block2 = blocks
    pairs_by_owner_block = {1: 0, 2: 0}
    for pair in equipment_plan["pairs"]:
        pairs_by_owner_block[pair["owner"]["block"]] += 1
    exclusive_b1 = block1["owners"] - pairs_by_owner_block[1]
    exclusive_b2 = block2["owners"] - pairs_by_owner_block[2]
    max_in_person = max(block["in_person"] for block in blocks)
    large_block = max(blocks, key=lambda block: block["in_person"])
    tables_used = {
        block["number"]: len({
            occupant["table"]
            for occupant in seating[block["number"]]["occupants"]
        })
        for block in blocks
    }
    tables_label = " y ".join(str(tables_used[block["number"]]) for block in blocks)
    b1_names = " + ".join(c["name"] for c in block1["cats"])
    b2_names = " + ".join(c["name"] for c in block2["cats"])
    b1_counts = " · ".join(f"{c['name']} ({c['total']})" for c in block1["cats"])
    b2_counts = " · ".join(f"{c['name']} ({c['total']})" for c in block2["cats"])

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
        <td>{block['in_person']}</td>
        <td>{block['online']}</td>
        <td>{block['in_person']} ({block['owners']} propios + {block['borrowers']} prestados)</td>
        <td>45 min</td>
      </tr>"""
    distribution_rows += f"""
      <tr>
        <td class="strong">Total</td>
        <td>5 categorías</td>
        <td class="strong">{total_students}</td>
        <td class="strong">{total_in_person}</td>
        <td>{total_online}</td>
        <td>{total_equipment} equipos ({total_pairs} compartidos)</td>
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
        <td>{cat['total']}</td>
        <td>{cat['in_person']}</td>
        <td>{cat['online']}</td>
        <td>Bloque {block['number']}</td>
        <td>{table_range(block['number'], cat, seating)}</td>
        <td>{cat['owners']}</td>
        <td>{cat['borrowers']}</td>
      </tr>"""
    summary_rows += f"""
      <tr>
        <td class="strong">Total</td>
        <td class="strong">{total_students}</td>
        <td class="strong">{total_in_person}</td>
        <td class="strong">{total_online}</td>
        <td>2 bloques</td>
        <td>{tables_label} mesas</td>
        <td class="strong">{total_equipment}</td>
        <td class="strong">{total_pairs}</td>
      </tr>"""

    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Organización de la competición — BebrasCuba 2026, Edición 5</title>
<meta name="author" content="BebrasCuba · Edición 5">
<meta name="description" content="Distribución de los {total_students} participantes ({total_in_person} en sede y {total_online} online) en dos bloques de 45 minutos, con {total_equipment} equipos aportados por los concursantes y pareo entre bloques. Evento: {FECHA_EVENTO}, {SEDE}, {SALA}.">
<style>{CSS}</style>
</head>
<body>

  <header class="masthead">
    <div class="brand-row">
      <div class="brand">BebrasCuba <span class="dot">·</span> 2026 <span class="dot">·</span> Edición 5</div>
      <div class="issue">Informe de organización · {FECHA_INFORME}</div>
    </div>
    <h1>Organización de la competición</h1>
    <p class="subtitle">Distribución de los {total_students} participantes ({total_in_person} en sede + {total_online} online) en dos bloques de 45 minutos, con {total_equipment} equipos aportados por los concursantes y pareo entre bloques. Evento: {DIA_EVENTO} {FECHA_EVENTO}, {SEDE}, {SALA}.</p>
  </header>

  <div class="metrics">
    <div class="metric"><div class="num">{total_students}</div><div class="lbl">Participantes</div></div>
    <div class="metric"><div class="num">{total_in_person}</div><div class="lbl">En sede</div></div>
    <div class="metric"><div class="num">{total_online}</div><div class="lbl">Online</div></div>
    <div class="metric"><div class="num">{total_equipment}</div><div class="lbl">Equipos en sede</div></div>
    <div class="metric accent"><div class="num">0</div><div class="lbl">Equipos adicionales</div></div>
  </div>

  <div class="event-grid">
    <div class="event-item"><div class="k">Fecha</div><div class="v">{DIA_EVENTO.capitalize()} {FECHA_EVENTO}</div></div>
    <div class="event-item"><div class="k">Sede</div><div class="v">{SEDE}</div></div>
    <div class="event-item"><div class="k">Sala</div><div class="v">{SALA}</div></div>
    <div class="event-item"><div class="k">Capacidad</div><div class="v">6 mesas × 4 = 24 plazas</div></div>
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
  <table class="tbl compact">
    <thead>
      <tr><th>Bloque</th><th>Categorías</th><th>Total</th><th>En sede</th><th>Online</th><th>Equipos en uso</th><th>Duración</th></tr>
    </thead>
    <tbody>{distribution_rows}
    </tbody>
  </table>

  <h2>Horario propuesto</h2>
  <table class="tbl">
    <thead><tr><th>Momento</th><th>Horario</th><th>Actividad</th><th>Duración</th></tr></thead>
    <tbody>
      <tr><td class="strong">Preparación</td><td>{PREP[0]} – {PREP[1]}</td><td>Apertura del local, encendido y verificación de los equipos</td><td>30 min</td></tr>
      <tr><td class="strong">Bloque 1</td><td>{BLOCK_TIMES[1][0]} – {BLOCK_TIMES[1][1]}</td><td>{escape(b1_names)} compiten ({block1['in_person']} en sede + {block1['online']} online)</td><td>45 min</td></tr>
      <tr><td class="strong">Transición</td><td>{TRANSITION[0]} – {TRANSITION[1]}</td><td>Cierre de sesión, limpieza de equipos y verificación</td><td>15 min</td></tr>
      <tr><td class="strong">Bloque 2</td><td>{BLOCK_TIMES[2][0]} – {BLOCK_TIMES[2][1]}</td><td>{escape(b2_names)} compiten ({block2['in_person']} en sede + {block2['online']} online)</td><td>45 min</td></tr>
    </tbody>
  </table>
  <p class="note">Hora propuesta: {PREP[0]}. El concurso comienza a las {BLOCK_TIMES[1][0]} tras 30 min de preparación del local. Cada bloque dura 45 min y los equipos se reutilizan tras el cierre de sesión. Los participantes de Cárdenas compiten online desde su municipio y no ocupan mesa ni equipo en la sede.</p>
{block_section(block1, seating)}
{block_section(block2, seating)}
{equipment_section(equipment_plan)}

  <section class="page-break">
    <div class="section-kicker">Resumen</div>
    <h2>Vista rápida por categoría</h2>
    <table class="tbl compact">
      <thead><tr><th>Categoría</th><th>Total</th><th>En sede</th><th>Online</th><th>Bloque</th><th>Mesas</th><th>PC propia (sede)</th><th>PC prestada (sede)</th></tr></thead>
      <tbody>{summary_rows}
      </tbody>
    </table>

    <div class="section-kicker" style="margin-top:20px;">Criterios</div>
    <h2>Reglas y verificación de la distribución</h2>
    <ul class="check">
      <li><strong>Cada categoría, en un solo bloque.</strong> Ninguna categoría se reparte entre bloques. Los participantes online de Cárdenas compiten en el mismo bloque que su categoría, pero desde su municipio.</li>
      <li><strong>Una computadora por estudiante presencial.</strong> Los {total_in_person} participantes en sede tienen un puesto: {total_equipment} aportan su equipo y {total_pairs} lo reciben en préstamo.</li>
      <li><strong>Mínimo de equipos: {total_equipment}.</strong> El bloque más grande (Bloque {large_block['number']}) tiene {max_in_person} estudiantes presenciales. Como solo {total_pairs} estudiantes no tienen PC, como máximo {total_pairs} equipos pueden compartirse; quedan {exclusive_b2} equipos exclusivos del Bloque {block2['number']} y {exclusive_b1} del Bloque {block1['number']}. {total_pairs} + {exclusive_b2} + {exclusive_b1} = {total_equipment}. No se requieren equipos adicionales de la sede.</li>
      <li><strong>Categorías consecutivas.</strong> Se agruparon Cadete–Junior en el Bloque 1 y Peque–Benjamín en el Bloque 2. Mantener Senior junto a Peque y Benjamín es consecuencia de la restricción de mínimos.</li>
      <li><strong>Capacidad del local y mesas.</strong> La sala cuenta con 6 mesas × 4 asientos = 24 plazas por bloque. El Bloque {block1['number']} usa {tables_used[block1['number']]} mesas ({block_table_span(block1, seating)}) y el Bloque {block2['number']} usa {tables_used[block2['number']]} ({block_table_span(block2, seating)}); la T6 queda libre como apoyo. Los asientos A–D se numeran alrededor de cada mesa empezando por el lado que mira al frente y en sentido horario. T1 (1;1), T4 (2;2) y T5 (3;1) están rotadas 90°.</li>
      <li><strong>Agrupación y recorrido del profesor ayudante.</strong> Las categorías se ubican en zonas contiguas: T1–T2 al frente y T3–T5 en las filas central y trasera. El pasillo central queda libre para que el profesor ayudante supervise desde el frente con un recorrido corto.</li>
      <li><strong>Pareo de equipos.</strong> {pairs_by_owner_block[1]} equipos del Bloque 1 pasan al Bloque 2 y {pairs_by_owner_block[2]} del Bloque 2 pasan al Bloque 1; se priorizó la mesa más cercana para reducir el traslado. Los otros {total_unshared} equipos se usan solo en el bloque de su dueño.</li>
    </ul>

    <div class="callout">
      <div class="callout-title">Cobertura y condición del plan</div>
      <p>Los {total_equipment} equipos de la sede son aportados por los concursantes presenciales. El plan asume que todos los estudiantes marcados con PC la traen; si alguno no lo hace, la sede debe cubrir esa ausencia. Los {total_online} participantes de Cárdenas no usan equipos de la sede.</p>
    </div>

    <div class="callout warning">
      <div class="callout-title">Pendiente de confirmar en Cárdenas</div>
      <p>Ninguno de los cuatro participantes online está marcado con PC propia. La sede de Cárdenas debe confirmar el equipo de César Javier Pascual Ramírez, César Yoel Hernández Amaro, Diego Ernesto Acosta Castro y Daniel Eduardo Armas Torres.</p>
    </div>

    <p class="note">Los nombres aparecen en orden alfabético dentro de cada categoría; la asignación de mesas, asientos y equipos es independiente de ese orden y puede ajustarse por accesibilidad sin cambiar la agrupación por categorías. La asignación respeta las 4 plazas por mesa y la rotación indicada. Las etiquetas «Online» indican que el participante compite desde Cárdenas y no ocupa mesa en la sede.</p>

    <div class="footer-note">BebrasCuba 2026 · Edición 5 — Informe de organización de la competición · Evento: {FECHA_EVENTO} · Elaborado el {FECHA_INFORME}</div>
  </section>

</body>
</html>
"""


def main() -> None:
    blocks = build_blocks()
    seating = build_seating(blocks)
    equipment_plan = build_equipment(blocks, seating)
    html = build_html(blocks, seating, equipment_plan)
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
        cats = ", ".join(f"{c['name']} ({c['total']})" for c in block["cats"])
        print(
            f"  Bloque {block['number']}: {block['size']} participantes "
            f"({block['in_person']} en sede + {block['online']} online), "
            f"{block['owners']} equipos propios + {block['borrowers']} prestados "
            f"({cats})"
        )
    print(
        f"  Equipos: {len(equipment_plan['equipment'])} propios, "
        f"{len(equipment_plan['pairs'])} compartidos, "
        f"{len(equipment_plan['equipment']) - len(equipment_plan['pairs'])} exclusivos"
    )


if __name__ == "__main__":
    main()

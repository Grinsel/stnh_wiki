# Daten-Pipeline (Python)

Die Python-Pipeline transformiert Paradox-Mod-Dateien aus git01 in JSON-Assets fuer das Frontend.

## Master-Script: `UPDATE_WIKI.py`

Orchestriert alle Phasen der Datenverarbeitung:

```
Phase 1: Validation     -> config.validate_paths()
Phase 2: Localisation   -> parse_localisation.main()
Phase 3: GFX Mapping    -> parse_gfx_mappings.main()
Phase 4: Events         -> generate_events_json.generate_all()
Phase 5: Content
   5a: Ships            -> generate_ships_json.generate_all()
   5b: Buildings        -> generate_buildings_json.generate_all()
   5c: Traits           -> generate_traits_json.generate_all()  (dict-by-id Dedup, vanilla -> mod override)
   5d: Governments      -> generate_governments_json.generate_all()
   5e: Megastructures   -> generate_megastructures_json.generate_all()
   5f: Anomalies        -> generate_anomalies_json.generate_all()
   5g: Empires          -> generate_empires_json.generate_all()
   5h: Economy          -> generate_economy_json.generate_all()
   5i: Resources        -> phase_resources()
                           -> parse_resources (46 Strategic Resources)
                           -> generate_resource_index (Producer/Consumer/Modifier-Index
                              ueber Buildings/Jobs/Districts/Megas/Deposits/Components)
                           Muss NACH allen Producer-Phasen laufen.
   5j: Search           -> generate_search_index + generate_cross_references
Phase 6: Ship Models    -> convert_ship_models.convert_all()  [optional]
Phase 7: Images         -> convert_images.convert_images()  [optional]
Phase 8: AI-Seiten      -> phase_ai(): node update/ai/generate_ai_pages.mjs --strict
                           (Klartext-Spiegel /ai/ fuer KI-Assistenten, laeuft als letzte
                           Phase nach split_loc; braucht Node 24 im PATH)
Phase 9: Summary        -> Statistiken + last_update.json
```

### Aufruf-Beispiele

```bash
python UPDATE_WIKI.py                        # Vollstaendig (~58s + Bilder)
python UPDATE_WIKI.py --skip-images          # Ohne Bilder (~58s)
python UPDATE_WIKI.py --only events          # Nur Events-Modul
python UPDATE_WIKI.py --only ships           # Nur Ships & Components
python UPDATE_WIKI.py --only buildings       # Nur Buildings & Districts
python UPDATE_WIKI.py --only traits          # Nur Traits, Traditions, Perks
python UPDATE_WIKI.py --only governments     # Nur Govs, Civics, Policies, Edicts, Councilors
python UPDATE_WIKI.py --only megastructures  # Nur Megastructures & Relics
python UPDATE_WIKI.py --only anomalies       # Nur Anomalies & Archaeology
python UPDATE_WIKI.py --only empires         # Nur Empires & Species
python UPDATE_WIKI.py --only economy         # Nur Jobs & Deposits
python UPDATE_WIKI.py --only resources       # Nur Strategic Resources + Producer-Index
python UPDATE_WIKI.py --only search          # Nur Search Index & Cross-References
python UPDATE_WIKI.py --only content         # Alle 8 Content-Module + Search
python UPDATE_WIKI.py --only loc             # Nur Localisation
python UPDATE_WIKI.py --only gfx             # Nur GFX-Mappings
python UPDATE_WIKI.py --only images          # Nur Bildkonvertierung
python UPDATE_WIKI.py --only ship_models    # Nur Ships + 3D-Modell-Konvertierung
python UPDATE_WIKI.py --only ai              # Nur /ai/-Klartext-Spiegel (Node-Generator, liest assets/ wie sie sind; kein changes.json/build-version)
```

## KI-Klartext-Spiegel `/ai/` (Node)

`update/ai/generate_ai_pages.mjs` erzeugt aus denselben `assets/*.json` und mit derselben
Lesbar-Mach-Logik (`js/humanize.js`, `js/i18n.js`) einen Klartext-Spiegel fuer Chatbots
(schlichte statische HTML-Seiten mit echten Links, ohne JavaScript; intern als Markdown gebaut
und beim Schreiben nach HTML gewandelt, seit 04.12.):
`ai/` sowie `llms.txt`, `robots.txt`, `sitemap.xml` im Wiki-Root. Nur Englisch, Node 24,
keine npm-Pakete. Details (Aufbau, Bereichs-Module, Pruefungen): `update/ai/README.md`,
Plan: `PLAN_AI_ACCESS_2026-12.md`.

- **Liegt im Git und geht mit jedem Update raus (Entscheid 04.12.).** `ai/` und die drei
  Root-Dateien werden committet (`.gitattributes`: immer LF). Jede UPDATE*.bat erzeugt sie neu
  und committet sie im SELBEN Commit wie die Daten: `UPDATE.bat`/`UPDATE_QUICK.bat` ueber die
  letzte Phase `ai` von `UPDATE_WIKI.py`, `UPDATE_EVENTS.bat`/`UPDATE_EVENTS_QUICK.bat`/
  `UPDATE_TECHTREE.bat` mit `python UPDATE_WIKI.py --only ai` nach der eigenen Pipeline.
  Die Deploy-Workflows bauen nichts.
- `--strict` (Phase `ai`): Vollstaendigkeit gegen `search_index.json`, Seitengroesse
  ≤ 50 KiB, tote Links, kein HTML. Exit 1 = Pruefung rot, 2 = Absturz; beides laesst die Phase
  scheitern.
- **Bei Fehler** (kein `node`, Pruefung rot, Absturz): Die Website-Aktualisierung wird trotzdem
  committet und gepusht, mit Warnung im Log und in der Commit-Nachricht (`(with phase errors)`
  bzw. `(AI pages not updated)`). Der Generator schreibt `ai/` auch bei roter Pruefung neu (zum
  Ansehen); `phase_ai` setzt `ai/` und die Root-Dateien danach auf den letzten Commit zurueck
  (`restore_ai_output`), so bleibt der vorige, stimmige Stand im Git. Zum Ansehen einer roten
  Ausgabe den Generator direkt starten: `node update/ai/generate_ai_pages.mjs --strict`.
- `--only ai` schreibt weder `assets/changes.json` (wuerde den Aenderungsbericht des
  vorigen Laufs durch einen leeren ersetzen) noch `js/build-version.js`.

## Parser-Architektur

Alle Parser nutzen `parse_pdx.py` als gemeinsame Basis (rekursiver Descent Parser).

**Warum kein PLY?** PLY hatte Probleme mit Error Recovery bei PDX-Sonderfaellen (Doppelpunkte in IDs, Operatoren, @Variablen). Der rekursive Descent Parser in parse_pdx.py ist robuster.

### Tokenizer (PdxLexer)

Token-Typen: `COMMENT`, `STRING`, `OPERATOR`, `LBRACE`, `RBRACE`, `VARIABLE`, `NUMBER`, `WORD`

### Parser (PdxParser)

```python
# Syntax-Mapping:
# key = value       -> {'key': 'value'}
# key = { ... }     -> {'key': [nested...]}
# { val1 val2 }     -> [val1, val2]
```

### Hilfsfunktionen (parse_helpers.py)

```python
get_value(data, key, default=None)   # Einzelwert extrahieren
get_all_values(data, key)            # Alle Werte eines Keys
get_blocks(data, key)                # Alle Bloecke eines Keys
```

### Globale @-Variable Aufloesung (parse_pdx.py)

```python
load_global_scripted_variables() -> dict
_ensure_globals_loaded()  # Lazy init beim ersten Parse-Aufruf
```

`parse_pdx.py` laedt beim ersten Aufruf alle `*.txt` aus
`common/scripted_variables/` (vanilla + mod, mod-Eintraege ueberschreiben).
Aktuell 2652 globale `@`-Vars. **File-lokale `@vars` haben Vorrang vor
globalen** (Stellaris-Semantik). Ohne diese Aufloesung erschienen Felder
wie `energy = @b1_upkeep` in Buildings/Jobs als Literal `@b1_upkeep` im
Wiki — jetzt wird der numerische Wert eingesetzt.

## Konfiguration: `config.py`

```python
# Nur diese beiden Pfade muessen angepasst werden:
STNH_MOD_ROOT = r"C:\Users\marcj\git01\New-Horizons-Development"
WIKI_ROOT = r"C:\Users\marcj\git10\stnh_wiki"

# Automatisch abgeleitet:
MOD_EVENTS_DIR, MOD_LOCALISATION_DIR, MOD_ON_ACTIONS_DIR, ...
OUTPUT_ASSETS_DIR, OUTPUT_PICTURES_DIR, OUTPUT_ICONS_DIR, ...

LANGUAGES = ['english', 'german', 'french', 'spanish', 'russian', 'polish', 'braz_por']
```

## Parser & Generatoren pro Modul

| Modul | Parser-Dateien | Generator | Output-JSONs |
|---|---|---|---|
| Events | parse_events, parse_on_actions, parse_event_chains, build_relationships | generate_events_json | events_index, events_detail/*, namespaces, relationships, on_actions, event_chains |
| Localisation | parse_localisation | (direkt) | localisation/{lang}.json |
| GFX | parse_gfx_mappings | (direkt) | pictures_map.json |
| Ships | parse_ships, parse_components, parse_ship_models | generate_ships_json | ships.json, components.json, ship_models_map.json |
| Ship Models | pdx_mesh_reader, convert_ship_models | (direkt) | models/{faction}/{ship}.glb |
| Buildings | parse_buildings, parse_districts | generate_buildings_json | buildings.json, districts.json |
| Traits | parse_traits, parse_traditions, parse_ascension_perks | generate_traits_json | traits.json, traditions.json, ascension_perks.json |
| Governments | parse_governments, parse_policies, parse_edicts, parse_councilors | generate_governments_json | governments.json, civics.json, authorities.json, policies.json, edicts.json, councilors.json |
| Megastructures | parse_megastructures, parse_relics | generate_megastructures_json | megastructures.json, relics.json |
| Anomalies | parse_anomalies, parse_archaeology | generate_anomalies_json | anomalies.json, archaeology.json |
| Empires | parse_empires, parse_species | generate_empires_json | empires.json, species.json |
| Economy | parse_jobs, parse_deposits | generate_economy_json | jobs.json, deposits.json |
| Resources | parse_resources, modifier_name_parser | generate_resources_json, generate_resource_index | resources.json, resource_producers.json |
| Galaxy Map | (Empires-Daten) | generate_galaxy_map_json | galaxy_map.json |
| Tech Item Map | (Tech + Content-Daten) | generate_tech_item_map | tech_item_map.json |
| Loc-Splitting | split_localisation | (direkt) | localisation/{lang}/{module}.json |
| Changes | generate_changes_json | (direkt) | changes.json, changes_history.json |
| Search | (alle obigen) | generate_search_index, generate_cross_references | search_index.json, cross_references.json, module_pages.json |
| Images | (GFX-Mapping) | convert_images | pictures/*.webp |

## Resources-Modul (Phase 5i)

Eigenstaendige Phase, die **nach** allen Producer-Phasen (5a-5h) laufen
muss. Baut einen Producer/Consumer/Modifier-Index ueber alle bisherigen
Module.

```
parse_resources.py (~80 LoC)
- Liest alle *.txt aus common/strategic_resources/ (vanilla zuerst, dann mod)
- Mod-Definitionen ueberschreiben Vanilla per ID (vanilla-then-mod-override)
- 46 Resources: 25 vanilla + 21 STNH-eigene

modifier_name_parser.py (~60 LoC)
- Heuristik die Stellaris-Modifier-Namen zerlegt:
    planet_miners_minerals_produces_mult
        -> resource=minerals, producer_stem=planet_miners,
           axis=produces, op=mult
- Erkennt op: add | mult
- Erkennt axis: produces | upkeep | cost | output

generate_resource_index.py (~150 LoC)
- Iteriert ueber buildings.json, jobs.json, districts.json,
  megastructures.json, deposits.json, components.json
- Sammelt direkte Producer-Links (Felder produces / consumes / cost / upkeep):
    1898 Producer-Links
- Wendet modifier_name_parser auf jedes Modifier-Feld an:
    502 Modifier-Links
- Output:
    by_resource[<id>]  = {producers, consumers, modifiers}
    by_producer[<id>]  = {produces, consumes, modifiers}

generate_resources_json.py (~50 LoC)
- Orchestrator: ruft parse_resources, schreibt resources.json
- Loest Loc-Keys, baut UI-Felder (icon, category, market_supply, ...)
```

Kategorien sind im Frontend von 4 (Basic/Advanced/Strategic/STNH) auf 2
(Economic/Strategic) konsolidiert. Vanilla-Resources, die in keinem
STNH-Producer auftauchen, werden default ausgeblendet — siehe
`RESOURCE_FORCED_VISIBLE` / `RESOURCE_FORCED_HIDDEN` in
`js/pages/economy-hub.js`.

## Trait-Dedup (Phase 5c)

`parse_traits.py` nutzt jetzt ein **Dict-by-id Pattern** (vanilla → mod
overrides) statt eines flachen Append-Listens. Vorher: 470 Items mit 9
Duplikaten (mod-Eintrag UND vanilla-Eintrag). Jetzt: 461 unique. Das
selbe Pattern findet sich in `parse_resources.py`.

## District-Icons-Pipeline

Neue Kategorie `districts` in `update/convert_icons.py:ICON_CATEGORIES`.
Filenames matchen 1:1 die District-IDs (55/56 Coverage — 1 Mod-only
District ohne DDS). 143 Icons konvertiert (mod 81 + vanilla rest).
Frontend (`js/pages/economy-hub.js`) rendert `icons/districts/<id>.webp`
in Card-List + Detail-Pane.

## Localisation-Splitting fuer Resources

`update/split_localisation.py`: Das `economy` Loc-Modul nimmt jetzt
zusaetzlich `resources.json` und alle Deficit-Keys (`<sr_id>_deficit`)
auf, damit der Resources-Tab im Lang-Switch korrekt uebersetzt wird.

## Lokalisierungs-Parser

```
parse_localisation.py
- Parst .yml-Dateien aller 7 Sprachen
- Regex: key:0 "value" oder key: "value"
- Encoding: UTF-8-SIG mit latin-1 Fallback (manche .yml haben Encoding-Probleme)
- Format-Codes (§R, §W, etc.) werden entfernt
- $key$-Referenzen werden rekursiv aufgeloest (Loop-Protection)
```

## Bildkonvertierung

```
convert_images.py
- DDS -> WebP via ImageMagick (magick convert)
- Animierte Sprites: Erster Frame zugeschnitten
- Resize: 480px Breite, proportional, Qualitaet 80
- Inkrementell: Nur neue/geaenderte Bilder
- Voraussetzung: ImageMagick im PATH
```

## Icon-Konvertierung (`convert_icons.py`)

Zentrales Tool fuer alle Modul-Icons (Buildings, Traits, Traditions, Perks,
Civics, Authorities, Jobs, Deposits, Relics, Edicts, Policies, Councilors,
Components, Flags). Konfiguriert ueber die Liste `ICON_CATEGORIES` — jede
Kategorie waehlt eine von vier Resolve-Strategien:

- **Direct-Scan** (Default): iteriert ueber Vanilla- und Mod-Dirs, nimmt jede
  `.dds` mit. Mod-Dateien ueberschreiben Vanilla automatisch (Reihenfolge
  vanilla + mod). Optional `recursive: True` fuer Unterordner.
- **GFX-Resolve** (`gfx_resolve: True`): liest Icon-Keys aus dem zugehoerigen
  JSON (`json_file` + `icon_field`), loest sie via `pictures_map.json` auf
  `texturefile` auf und konvertiert die gefundene DDS. Robust gegen Mod-
  spezifische Naming-Quirks (Edicts, Policies, Councilors).
- **Hybrid** (`hybrid_resolve: True`): kombiniert beide — zuerst GFX-Resolve
  (hat Vorrang), dann Direct-Scan als Catch-all. Fuer Module, in denen der
  JSON-Key explizit `GFX_xxx` ist und die Icons in tief verschachtelten
  Unterordnern liegen (z.B. `gfx/interface/icons/ship_parts/<cat>/`).
- **Flags-Lookup** (`flags_lookup: True`): Spezialfall fuer Empire-Flags mit
  Kategorie-Unterordnern (`trek/`, `human/`).

Output: WebP in `icons/<output>/` (ImageMagick, `-resize 64x64 -quality 80`).
Inkrementell per `os.path.exists(output_path)` — zweiter Lauf ueberspringt
alles.

Pro Kategorie wird nach dem Konvertieren zusaetzlich eine
`icons/<output>/_index.json` geschrieben: eine flache Liste aller
konvertierten Stems. Das Frontend kann damit pruefen welche Icons real
vorhanden sind, ohne 667 HEAD-Requests pro Seitenaufruf zu machen —
aktuell nutzt das der Deposits-Tab, um Items mit Generic-Fallback ans
Listen-Ende zu sortieren.

### Relic-spezifischer Pfad (`portrait` → `icon`)

`parse_relics.py` leitet das JSON-Feld `icon` nicht mehr aus dem Relic-id
ab, sondern aus dem `portrait = "GFX_relic_xxx"` Feld der Mod-Definition.
Der Hybrid-Resolver (konfiguriert mit `gfx_key_prefix='GFX_relic_'` und
`stem_strip_prefix='r_'`) loest dann auf die tatsaechliche DDS-Datei auf
(z.B. `r_hologram_bottle` → `GFX_relic_moriarty` → `r_moriarty.dds`).

## Ship Model Pipeline

```
Modell-Kette:
  common/ship_sizes/*.txt          -> graphical_culture per ship_size
  gfx/models/ships/{faction}/*.asset -> entity -> pdxmesh name
  gfx/models/ships/{faction}/*.gfx   -> pdxmesh -> .mesh file + textures
  gfx/models/ships/{faction}/*.mesh  -> Binary PdxMesh (@@b@ header)
  gfx/models/ships/{faction}/*.dds   -> DDS-Texturen (Diffuse, Normal, Specular)

Pipeline:
  1. parse_ship_models.py  -> ship_models_map.json (ship_id -> faction -> model info)
  2. pdx_mesh_reader.py    -> PdxMesh-Binaer-Parser (@@b@ -> Vertices, Normals, Triangles)
  3. convert_ship_models.py -> .mesh -> .glb (nur Geometrie, pygltflib)

Output:
  models/{faction}/{ship_id}.glb  (nur Mesh-Geometrie, graues Material, keine Texturen)

Inkrementell: Skip-if-exists (wie convert_images.py).
Voraussetzungen: pygltflib>=1.16.0
```

## Techtree-Pipeline (noch nicht lauffaehig)

```
update/techtree/                    # 27 Scripts, Kopie aus git09
- balance_center_bridge.py          # Braucht Anpassung (balance_center/ fehlt)
- parse_technologies.py             # Eigener PLY-basierter Parser
- generate_tech_json.py             # Tech-Baum generieren
```

Status: Kopiert, aber `balance_center_bridge.py` benoetigt `balance_center/` Verzeichnis, das in git01 nicht existiert. Muss adaptiert oder ersetzt werden (siehe TODO.md Phase 11.2).

## Abhaengigkeiten

| Abhaengigkeit | Version | Zweck | Erforderlich? |
|---|---|---|---|
| Python | 3.8+ | Pipeline | Ja |
| pygltflib | 1.16+ | GLB-Erzeugung (Ship Models) | Nur fuer Ship Models |
| ImageMagick | 7+ | DDS->WebP (Event-Bilder) | Nur fuer Bilder |
| Node.js | 24 | `/ai/`-Generator (Phase `ai`, alle UPDATE*.bat) | Fuer neue KI-Seiten; ohne Node bleibt der vorige `ai/`-Stand (Warnung) |
| npm | - | - | Nicht benoetigt (keine Pakete) |

Die Kern-Pipeline nutzt Python-Standardbibliothek. Die Ship-Model-Pipeline benoetigt zusaetzlich `pygltflib` (siehe `update/requirements.txt`). Der `/ai/`-Generator braucht nur Node selbst.

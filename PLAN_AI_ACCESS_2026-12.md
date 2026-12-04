# Plan: KI-Zugang `/ai/` für das STNH-Wiki

> **Status: ENTWURF** (04.12.2026) — wartet auf Marcs Freigabe.
> Anlass: Nutzerfrage „Is there a way that the wiki can be made so that all tooltip data can be read by chatbots?"

## Ziel

Menschen nutzen die Wiki wie bisher. Chatbots und KI-Agenten bekommen unter `/ai/` dieselben
Inhalte als schlichten, ausgeschriebenen Text. Beide Fassungen entstehen aus **demselben
Datensatz** (`assets/*.json`); die KI-Fassung wird bei jedem Deploy automatisch neu erzeugt und
ist dadurch immer vollständig und aktuell. In der Fußzeile jeder normalen Seite steht ein
sichtbarer Link, den der Nutzer seinem Chatbot gibt.

## Ausgangslage (geprüft am 04.12.2026)

- Die HTML-Seiten sind leere Hüllen (`index.html` 6,7 KB); der Inhalt wird im Browser per
  JavaScript aus `assets/*.json` gebaut. Ein Bot, der kein JavaScript ausführt, sieht nichts.
- Tooltips entstehen erst beim Hover (`js/tech/render.js:530` `formatTooltip`; Events über
  `js/humanize.js`).
- Die JSONs enthalten Schlüssel statt Text (`civic_tooltip_not_egalitarian`,
  `planet_resettlement_unemployed_destination_mult: 0.15`); Texte liegen in
  `assets/localisation/<sprache>/<modul>.json`.
- `assets/search_index.json` listet alle 21.758 Einträge mit Modul und Typ: 8.692 Events,
  6.532 Komponenten, 1.998 Technologien, 686 Deposits, 671 Gebäude, 465 Traits, 457 Traditionen,
  440 Schiffe, 348 Civics, 299 Jobs, Rest kleiner.
- `js/humanize.js` (65 KB, die ganze Lesbar-Mach-Logik) hat genau eine Browser-Abhängigkeit
  (`document.createElement` in `esc()`, Zeile 23) und braucht sonst nur `I18n.t`. Es läuft mit
  einem kleinen Ersatz für diese zwei Dinge auch in Node.
- Deployment: GitHub Actions (`.github/workflows/deploy.yml`) lädt den Repo-Inhalt unverändert
  als Pages-Artefakt hoch. Kein Jekyll, `.md`-Dateien werden also roh ausgeliefert.
- Es gibt weder `robots.txt` noch `sitemap.xml` noch `llms.txt`. `.git` ist bereits 1,2 GB groß.

## Kernentscheidungen

1. **Kein zweiter Datensatz, keine zweite Lesbar-Mach-Logik.** Ein Node-Skript
   `update/generate_ai_pages.mjs` liest die vorhandenen `assets/*.json` und lädt das vorhandene
   `js/humanize.js` und `js/i18n.js`. Wird `humanize.js` für die Menschen-Seite verbessert,
   verbessert sich die KI-Fassung beim nächsten Deploy mit. Neu ist nur die Ausgabe als Text
   statt als HTML-Schnipsel (ein Umwandler HTML → Markdown für die wenigen Klassen, die
   `humanize.js` erzeugt).
2. **Erzeugung im Deploy, nicht im Repo.** `deploy.yml` bekommt vor dem Upload einen Schritt
   „Node einrichten + `node update/generate_ai_pages.mjs`". Der Ordner `ai/` steht in
   `.gitignore`. Vorteile: Die KI-Fassung kann nie hinter den Daten zurückbleiben, niemand muss
   an `git add ai/` in fünf `UPDATE*.bat` denken (genau dieses Muster war der Mesh-Bug im
   Juli), und das Repo wächst nicht um zehntausende Dateien je Update.
3. **Viele kleine Seiten statt großer Dateien.** Bots lesen je Abruf nur begrenzt viel. Jede
   Seite bleibt unter rund 50 KB; Verzeichnisse werden geteilt, wenn sie größer würden.
4. **Vollständigkeit wird geprüft, nicht gehofft.** Am Ende vergleicht das Skript: Jeder
   Eintrag aus `search_index.json` hat eine Seite und steht in einem Verzeichnis. Fehlt einer,
   bricht der Deploy ab. Felder, die keine eigene Darstellung haben, laufen durch eine
   allgemeine Ausgabe (`Humanize.humanizeBlock`), neue Daten erscheinen also von selbst.
5. **Sprache: nur Englisch.** Die Mod-Texte sind englisch am vollständigsten, Chatbots
   übersetzen selbst. Sieben Sprachen wären siebenmal so viele Dateien ohne Gewinn.

## Aufbau von `/ai/`

```
/llms.txt                       Kurzbeschreibung + Verweis auf /ai/ (Konvention für KI-Agenten)
/robots.txt                     erlaubt alles, nennt die Sitemap
/sitemap.xml                    alle /ai/-Seiten + die 9 HTML-Seiten
/ai/index.md                    Einstieg: was ist das, wie navigieren, Stand/Version, Bereiche
/ai/<bereich>/index.md          Verzeichnis eines Bereichs: Name, ID, Kurzinfo, Link
/ai/<bereich>/<gruppe>.md       geteiltes Verzeichnis, wo eines zu groß wäre
/ai/<bereich>/<id>.md           ein Eintrag, vollständig
```

Bereiche und Gruppierung der Verzeichnisse:

| Bereich | Einträge | Verzeichnis geteilt nach |
|---|---|---|
| `events` | 8.692 | Namespace (289, wie `assets/events_detail/`) |
| `components` | 6.532 | Typ und Größe |
| `tech` | 1.998 | Bereich (Physics/Society/Engineering) und Kategorie |
| `buildings`, `districts` | 742 | ungeteilt bzw. nach Kategorie |
| `deposits`, `jobs`, `resources` | 1.032 | ungeteilt |
| `traits`, `empires` | 577 | ungeteilt |
| `traditions`, `civics`, `governments`, `councilors`, `edicts`, `policies`, `ascension_perks`, `authorities` | 1.379 | je Typ |
| `ships` | 440 | ungeteilt |
| `megastructures`, `relics`, `anomalies`, `archaeology` | 366 | je Typ |

Eine Eintragsseite enthält, soweit vorhanden: Name, ID, Typ, Beschreibung, Kosten/Stufe,
Voraussetzungen (als Links auf deren `/ai/`-Seiten), Effekte und Modifikatoren ausgeschrieben
(„+7 Cloaking Strength"), was der Eintrag freischaltet, für welche Reiche er gilt, bei Events
Auslöser, Optionen und Folgen. Dazu die Querverweise aus `assets/cross_references.json` und
`assets/relationships.json` sowie der Link auf die Menschen-Seite.

## Der Hinweis für KIs auf den normalen Seiten

Marcs Entscheid 04.12.2026: nur ein sichtbarer Link in der Fußzeile jeder der 9 HTML-Seiten,
für den Menschen gedacht, der ihn seinem Chatbot gibt. Kein `<noscript>`-Block, kein
`<link rel="alternate">`; viele Chatbots sind zu eingeschränkt, um solchen Hinweisen zu folgen,
mehr als den Link kann man nicht anbieten.

Text: „Using an AI assistant? Give it this link: https://www.stnewhorizons.org/ai/index.md"

Der Link steht als festes HTML im `<footer id="site-footer">`, nicht per JavaScript eingefügt,
damit auch ein Bot, der die Seite roh liest, ihn findet.

## Schritte

1. **Gerüst und Tech.** `generate_ai_pages.mjs` mit Node-Ersatz für `document`/`I18n`,
   HTML→Markdown-Umwandler, Seiten und Verzeichnisse für `tech`. Vergleich von 10 Technologien
   gegen den Hover-Tooltip der Menschen-Seite.
2. **Alle übrigen Bereiche** nach der Tabelle oben, Events zuletzt (größter und
   verschachteltster Bereich; große Namespaces wie `STH_relic_hunters` mit 627 KB Rohdaten
   brauchen die Teilung je Event).
3. **Vollständigkeits-Prüfung** gegen `search_index.json`, Größen-Prüfung je Seite, Prüfung
   auf tote interne Links. Alle drei brechen bei Fehler ab.
4. **Einstieg:** `llms.txt`, `robots.txt`, `sitemap.xml`, `/ai/index.md`; Hinweis in die 9
   HTML-Seiten.
5. **Deploy:** Schritt in `deploy.yml` (das doppelte `pages.yml` vorher klären), `ai/` in
   `.gitignore`, lokaler Aufruf als Phase `ai` in `UPDATE_WIKI.py` zum Testen.
6. **Echter Test** mit ChatGPT, Claude und Gemini: den `/ai/index.md`-Link geben und eine
   konkrete Frage stellen („What does Raider Prototype Cloaking require and unlock?"). Ergebnis
   in dieser Datei festhalten.
7. **Doku:** `CLAUDE.md`, `docs/PIPELINE.md`, `docs/DEVELOPMENT.md` (Node als Voraussetzung).
   Antwort an den Nutzer mit dem Link.

## Risiken und offene Punkte

- **Bots finden `/ai/` nicht von selbst.** Der Weg ist: Der Nutzer gibt seinem Chatbot den
  Link aus der Fußzeile. Schritt 6 zeigt, wie gut die Bots danach mit den Verzeichnissen
  zurechtkommen.
- **Kein Suchen.** Ein Bot kann nur Verzeichnisse durchblättern. Reicht das im Test nicht,
  wäre die nächste Stufe ein Abfrage-Server (MCP/API); der braucht eigenes Hosting und ist
  nicht Teil dieses Plans.
- **Node wird Voraussetzung** für den Deploy (auf GitHub-Runnern vorhanden) und für den lokalen
  Test (auf Marcs Rechner v24 vorhanden).
- **Umfang der Tech-Seiten:** `formatTooltip` hängt an D3/ES-Modulen und wird nicht
  wiederverwendet; die Tech-Daten enthalten die fertigen Anzeigetexte aber schon
  (`effects[].display`), es wird also nichts doppelt berechnet.
- **Größe des Pages-Artefakts:** rund 21.800 kleine Dateien, geschätzt 40–80 MB zusätzlich.
  Vor Schritt 5 messen; GitHub Pages erlaubt 1 GB je Seite.

## Umsetzungsstand

Stand 04.12.2026, Seiten-Anbindung (Generator unter `update/ai/` separat, nicht Teil dieses Eintrags);
nichts committet, nichts deployt.

- [x] Schritt 4 (Hinweis): fester Fußzeilen-Link in allen 9 HTML-Seiten
  (`<p class="footer-ai">` im `<footer id="site-footer">`), Stil `#site-footer .footer-ai` in
  `style.css` (zweite Zeile, darf umbrechen, URL bricht überall). Kein JS geändert: kein Skript
  schreibt die Fußzeile um. Fußzeile ist nicht übersetzt, daher kein Schlüssel in `js/ui-strings.js`.
- [x] Schritt 5 (Deploy): `actions/setup-node@v4` (Node 24) + `node update/ai/generate_ai_pages.mjs --strict`
  nach Checkout, vor dem Artefakt-Upload, in `deploy.yml` UND `pages.yml` (beide deployen bei
  jedem Push auf `master`, inhaltsgleich; `pages.yml` wäre zu entfernen). Workflow nicht ausgeführt.
- [x] Schritt 5 (lokal): Phase `ai` in `update/UPDATE_WIKI.py` (letzte Phase, nach `split_loc`;
  `--only ai`; scheitert klar ohne `node`). Phase nicht ausgeführt.
- [x] Schritt 7 (Doku): `CLAUDE.md`, `docs/PIPELINE.md`, `docs/DEVELOPMENT.md`, `docs/FILE_STRUCTURE.md`.
- [ ] **Offen, blockierend:** `www.stnewhorizons.org` wird NICHT von GitHub Pages ausgeliefert,
  sondern von Railway (DNS-Alias `*.up.railway.app`, `Caddyfile`, Antwort-Header `Server: railway-hikari`);
  GitHub Pages hat keinen CNAME und bedient nur `grinsel.github.io/stnh_wiki/`. Der Deploy-Schritt
  wirkt also nur dort. Für die eigene Domain muss der Railway-Build den Generator ausführen (oder
  die Domain auf Pages umziehen) — Entscheid Marc. Zusätzlich: Caddy liefert für fehlende Pfade
  `index.html` mit 200 aus (`try_files … /index.html`), `/ai/index.md` sieht also heute „da“ aus.
- [x] `llms.txt`, `robots.txt`, `sitemap.xml` stehen inzwischen in `.gitignore` (Generator-Stufe).

Stand 04.12.2026 abends, Generator (Prüfung Hauptsession):

- [x] Schritte 1–3: 22 Bereiche unter `update/ai/areas/`, Gesamtlauf `--strict` Exit 0,
  alle 21.758 Einträge aus `search_index.json` abgedeckt, 22.177 Seiten, 63 MB, rund 16 s,
  zwei Läufe byte-gleich. Volle englische Lokalisierung (`assets/localisation/english.json`)
  wird geladen wie im Browser nach `loadFullLocalisation()`.
- [x] Abgleich im Browser (localhost und Live-Seite): Tech-Tooltip und Tech-Detail stimmen;
  Fußzeilen-Link sichtbar.
- [ ] Schritt 6 (Test mit echten Chatbots): offen, erst möglich, wenn `/ai/` öffentlich liegt.
- [ ] **Marcs Entscheid 04.12.: Auslieferung über Railway bleibt offen („ich schaue selbst").**
  Bis dahin NICHT pushen: Die 9 HTML-Seiten tragen den Fußzeilen-Link schon, `/ai/` läge auf
  Railway aber nicht vor (gitignoriert), der Link führte auf die `index.html`-Rückfallseite.
  Achtung: Jede `UPDATE*.bat` committet per `git add -A` und pusht den Arbeitsbaum.

### Befunde an der Menschen-Seite (nicht behoben, Entscheid Marc)

Im Browser bestätigt:
- Event per Direktlink (`events.html?...&selectedEvent=theFederation.100`, auch live): Optionen
  zeigen Rohschlüssel (`theFederation.100.a`, „Society 12359") statt Text, weil das Detailfenster
  vor dem Nachladen der vollen Lokalisierung gezeichnet wird.
- `exploration.html`, Anomalie `AST_CLUSTER_CAT`: „[object Object]" bei den Ausgängen
  (`js/pages/exploration.js:147`).

Von den Agenten aus dem Code gelesen, nicht im Browser nachgeprüft:
- `js/humanize.js`: Werte laufen ohne Trennung zusammen („+1000 Alloys+50 Influence");
  „[object Object]" bei `set_variable`/`check_variable`/`custom_tooltip_fail` mit Block
  (649 Stellen auf 133 Seiten); `fail_text` wird nie gezeigt; `humanizeAiWeight` verliert Bedingungen.
- `js/render.js` `renderOption`: bedingte Optionsnamen als „text / [object Object]" (35 Optionen).
- `js/pages/ships.js` `showDetail`: 4.453 Komponenten zeigen nur den Gruppentext statt der eigenen Beschreibung.
- `js/pages/governments.js`: 131 Einträge ohne Beschreibung, obwohl `<name_key>_desc` Text hat.
- `js/pages/exploration.js:178`: Archäologie-Stufen leer (`lead_time` existiert nicht).
- Daten: 129 Techs mit Schein-Effekt „Factor"; Ausbauketten der Megastrukturen fehlen;
  32 Tech-IDs in Komponenten/Schiffen fehlen im Techtree; 233 Textschlüssel ohne Text.
- `deploy.yml` und `pages.yml` sind inhaltsgleich und laufen beide bei jedem Push.

## Testbefunde 04.12.

Erster echter Chatbot-Test (Bot läuft von `http://localhost:8765/ai/index.md` bis
`ai/tech/tech_physics_duotronic_4.md`). Drei Befunde, alle im Generator für alle Bereiche behoben:

1. **Zeichensalat (Mojibake).** Der lokale Server (`python -m http.server`) schickt `text/markdown`
   ohne `charset`; der Bot las UTF-8 als Latin-1 („â€”" statt „—").
   - Generator: eigene Struktur nur noch ASCII (` - ` statt Gedankenstrich, ` > ` im Brotkrumenpfad,
     ` | ` in Fuß- und Up-Zeilen, `->`/`<-`, gerade Anführungszeichen, „Part 1: A to B").
     Neuer Schlusslauf `lib/typography.mjs` (`asciiTypography`) über alle Seiten und `llms.txt`,
     `robots.txt`, `sitemap.xml`: bildet auch Typografie aus Spieltext, `humanize.js` und
     `ui-strings.js` auf ASCII ab. Echte Buchstaben (é, ü, ö, ...) bleiben UTF-8.
     Neue Prüfung (e) in `lib/checks.mjs`: jedes verbotene Zeichen = Exit 1 (auch ohne `--strict`).
   - Zählung in `ai/` vorher → nachher: — 67.105 → 0, › 35.395 → 0, · 22.767 → 0, → 13.421 → 0,
     ← 6.127 → 0, “/” je 6.095 → 0, × 1.253 → 0, ’ 811 → 0, … 26 → 0, – 21 → 0, ´ 13 → 0,
     « » je 5 → 0, U+200E 2 → 0. Übrig: 54 Buchstaben (é, ü, ó, ä, Ä, ö) und 4 × `§` (Farbcode-Rest
     „§*" im Spieltext, bewusst nicht angefasst).
   - `Caddyfile`: `text/markdown; charset=utf-8` für vorhandene `*.md`, `text/plain; charset=utf-8`
     für `/llms.txt` und `/robots.txt`, `Cache-Control: public, max-age=3600, must-revalidate`
     für `/ai/*` und die drei Wurzeldateien; sonst unverändert (Fallback auf `index.html` bleibt).
     Geprüft mit dem offiziellen Docker-Image `caddy:2` (validate + curl), nicht auf Railway selbst.
   - Neuer lokaler Testserver `update/ai/serve_local.py [port]` (Standard 8765, 127.0.0.1).
2. **Wiederholte Effekte.** Die Daten führen einen Komponenten-Modifikator je Komponente einmal auf
   (Duotronic: 8 × „+15% Sublight Speed"); ein Bot addiert das zu +120 %. Jetzt EINE Zeile je
   gleichem Effekt (Text, Schlüssel, Wert, Quelle) mit den Komponenten als Unterpunkte und dem Satz,
   dass der Bonus zu jeder Komponente einzeln gehört und für die Technologie nicht kumuliert.
   Nur Darstellung, keine Information fällt weg. Vorher 3.186 Wiederholungszeilen auf 456 Tech-Seiten,
   nachher 0 (362 Sammelzeilen auf 174 Seiten). Andere Bereiche geprüft: Ereignis-Verweise
   („via option ...") und Ressourcen-Modifikatoren („from X") sind verschiedene Quellen, keine
   Wiederholung; bei den Ressourcen steht jetzt dazu „Each line is a separate source ... not one
   combined bonus". Die Menschen-Seite (`js/tech/render.js`, `js/pages/tech-list.js`) wiederholt
   die Zeilen weiterhin (dort ohne Komponentennamen).
3. **Parser-Reste.**
   - `factor` (1.117 Effektzeilen auf 444 Techs, davon 364 Techs mit `factor = 0`) und `add`
     (35 Zeilen): stammen aus `ai_weight`-/`weight_modifier`-Blöcken
     (`modifier = { factor = 0 <Bedingung> }`), die `update/techtree/component_parser.py` als ersten
     `modifier = { }` greift. Kein Effekt → auf den KI-Seiten weggelassen; 412 Techs, die nur solche
     Zeilen hatten, zeigen jetzt „None listed." Nachher 0 Zeilen.
   - „Other: Custom" (573 Techs) sowie „component" (83), „ship" (82), „diplo_action" (51) unter
     „Other": das sind Blocknamen von `prereqfor_desc` im Spielskript, jeweils mit `title`/`desc`-
     Textschlüssel (im Mod-Quelltext nachgesehen). Die Pipeline behält nur den Blocknamen; die
     Texte stehen zwar in `english.json`, aber die Zuordnung Tech → Schlüssel fehlt in `assets/`.
     Entscheidung: nicht mehr als Freischaltung „Custom" listen; stattdessen ein Satz, dass der
     Spiel-Tooltip einen handgeschriebenen Freischalt-Eintrag hat, dessen Text nicht in den
     Wiki-Daten steht (plus Verweis auf „Required by"). Vorher 789 Zeilen auf 751 Seiten, nachher 0.
   - Offen (Pipeline, nicht Teil dieses Auftrags): `prereqfor_desc`-`title`/`desc` in die Tech-Daten
     übernehmen, dann ließe sich der echte Text zeigen; `component_parser.py` sollte nur den
     obersten `modifier`-Block lesen und `ship_modifier` mitnehmen (Duotronic-Computer haben
     `ship_accuracy_add`/`ship_tracking_add`, die als Tech-Effekt fehlen).

Lauf danach: `--strict` Exit 0, alle Prüfungen (a)–(e) grün, zwei Läufe byte-gleich.

## Entscheid 04.12.: KI-Seiten liegen im Git

Marc: Je Mod-Update läuft genau EINE `UPDATE*.bat`, sonst nichts; sie muss für die Menschen-Seite
und den KI-Spiegel gleichermaßen „einfach gehen". Da `www.stnewhorizons.org` von Railway direkt
aus dem Repo ausgeliefert wird, gibt es keinen Build-Schritt, der `ai/` erzeugen könnte. Die
Kernentscheidung 2 („Erzeugung im Deploy, nicht im Repo") ist damit aufgehoben.

Was sich geändert hat:
- `.gitignore`: Block für `/ai/`, `/llms.txt`, `/robots.txt`, `/sitemap.xml` entfernt. Neue
  `.gitattributes`: diese Pfade immer `text eol=lf` (kein Umwandeln, keine 22.000
  CRLF-Warnungen bei `core.autocrlf=true`).
- Alle fünf `UPDATE*.bat` committen `ai/ llms.txt robots.txt sitemap.xml` im SELBEN Commit wie
  die Daten (eigene `git add`-Zeile, damit ein fehlender Pfad nie das Hinzufügen der
  Website-Dateien verhindert). `UPDATE.bat`/`UPDATE_QUICK.bat` erzeugen die Seiten wie bisher in
  der letzten Phase `ai` von `UPDATE_WIKI.py`; `UPDATE_EVENTS.bat`, `UPDATE_EVENTS_QUICK.bat` und
  `UPDATE_TECHTREE.bat` rufen nach ihrer eigenen Pipeline `python UPDATE_WIKI.py --only ai` auf.
- `--only ai` schreibt weder `assets/changes.json` (hätte den Änderungsbericht des
  Events-/Techtree-Laufs durch einen leeren ersetzt) noch `js/build-version.js`.
- Fehlerfall (kein Node, Prüfung rot, Absturz): Die Website wird trotzdem committet und gepusht,
  mit Warnung im Log und im Commit-Text (`(with phase errors)` bzw. `(AI pages not updated)`).
  Der Generator schreibt `ai/` auch bei roter Prüfung neu; `phase_ai` setzt danach `ai/` und die
  drei Root-Dateien auf den letzten Commit zurück (`restore_ai_output`), so geht nie ein halber
  oder roter Stand raus, sondern der vorige, stimmige.
- Nebenbei behoben: In `UPDATE.bat`/`UPDATE_QUICK.bat` schloss die `)` in
  `set PIPELINE_WARN= (with phase errors)` den `if`-Block vorzeitig; dadurch wurde auch ein
  Pipeline-Abbruch (Exit 1) committet und gepusht. Jetzt `set "PIPELINE_WARN=..."`: Exit 2 =
  committen mit Warnung, jeder andere Fehler = Abbruch.
- Die Node-Schritte in `deploy.yml`/`pages.yml` sind wieder entfernt (überflüssig).
- Bekannte Grenze: Die Events- und Techtree-Läufe erneuern `search_index.json` nicht. Der
  KI-Spiegel folgt dort dem alten Suchindex; ist ein Eintrag im Mod entfallen, scheitert der
  Generator (Warnung, alter Stand bleibt) bis zum nächsten `UPDATE.bat`/`UPDATE_QUICK.bat`.

## Testbefund ChatGPT: absolute Links (04.12.)

ChatGPT holte `/ai/index.md` von der Live-Seite, kam aber nicht zu `/ai/ships/index.md`, obwohl
die Seite erreichbar ist (curl: 200, `text/markdown; charset=utf-8`). Ursache: Das Web-Werkzeug
öffnet nur URLs, die wörtlich in bereits geholtem Text stehen; relative Markdown-Ziele
(`ships/index.md`, `../tech/x.md`) in einer `text/markdown`-Antwort zählen nicht.

- Generator: Jeder Link zwischen Spiegelseiten ist jetzt die volle URL
  `https://www.stnewhorizons.org/ai/<pfad>.md` (eine Stelle: `mirrorUrl()` in
  `update/ai/lib/config.mjs`, genutzt von `pageHref()` in `lib/site.mjs` und `lib/rootfiles.mjs`).
  Neue Option `--base-url <url>` für lokal navigierbare Testausgaben; Standard und
  committeter Stand = Produktions-URL. Hinweistext in `ai/index.md` und `llms.txt` angepasst.
- Prüfung (c) bildet absolute Spiegel-URLs auf Dateien ab; ein relativer Link ist jetzt ein Fehler.
- Lauf `--strict`: Exit 0, (a)-(e) grün, zwei Läufe byte-gleich. Vorher -> nachher:
  22.174 -> 22.277 Seiten, 63.125.539 -> 72.286.373 Bytes (+14,5 %), Gruppenseiten 370 -> 472
  (davon Teilseiten 21 -> 34), geteilte Einträge 11 -> 11 (Teildateien 22 -> 23),
  relative `.md`-Linkziele 234.976 -> 0.
- Offen: erneuter ChatGPT-Test gegen die Live-Seite nach dem nächsten Push.

## Testbefund ChatGPT/Gemini 04.12.: Ausgabe als HTML

Test auf der Live-Seite mit der Frage „Welche Technologie brauche ich als Borg für einen Kubus?
Info auf https://www.stnewhorizons.org/":

- **Claude** (mit echtem Browser) navigiert den Markdown-Spiegel ohne Probleme.
- **ChatGPT** (Web) fand den Fußzeilen-Link auf der HTML-Startseite und holte `/ai/index.md`,
  konnte aber weder `/ai/ships/index.md` noch den Tech-Index öffnen, weder mit relativen noch
  (nach dem Umbau oben) mit absoluten URLs im Markdown-Text. Die Seiten antworten mit 200 und
  `text/markdown; charset=utf-8`, auch mit ChatGPT-User-Agent. Arbeitshypothese: Das Werkzeug
  öffnet nur URLs vom Nutzer und echte Hyperlinks (HTML `<a href>`) geöffneter Seiten; URLs im
  Text einer `text/markdown`-Antwort sind für es keine Links.
- **Google Gemini** konnte den Spiegel gar nicht lesen; es stützt sich vor allem auf Googles
  Index, und Google indexiert HTML weit besser als `.md`.

Entscheid: Die Spiegelseiten werden schlichtes statisches HTML mit echten `<a href>`-Links statt
`.md`-Dateien. Gleicher Inhalt, gleiche Struktur, gleiche Vollständigkeitsgarantien.

- Umsetzung: Bereichs-Module und die ganze Markdown-Erzeugung bleiben. Neu ist ein Schritt beim
  Schreiben: eigener Wandler Markdown -> HTML ohne npm-Pakete (`update/ai/lib/mdhtml.mjs`), genau
  für den Dialekt, den der Generator erzeugt (Bestandsaufnahme über die ganze Ausgabe: Überschriften
  h1-h4, einzeilige Absätze, verschachtelte `- `-Listen mit 2 Leerzeichen je Ebene, `1. `-Listen
  nur oben, `---`, ```` ```text ````-Blöcke der Rohdaten, Code-Spans auch mit doppeltem Backtick,
  `**`/`*`/`***`, Links, Backslash-Escapes; keine Tabellen, Zitate, Bilder, kein rohes HTML).
  Was außerhalb des Dialekts liegt, meldet der Wandler, Prüfung (d) wird dann rot. Selbsttest:
  `node update/ai/test/mdhtml_selftest.mjs` (97 Fälle, grün). Der Wandler lief vorab über alle
  22.277 alten `.md`-Seiten: 0 Meldungen, 0 Wohlgeformtheits-Fehler.
- Jede Seite: `<!doctype html>`, `<html lang="en">`, `<meta charset="utf-8">`, Viewport,
  `<title>` = Name + " - STNH Wiki (text mirror)", `<link rel="canonical">` auf die eigene
  absolute URL, eine Zeile Inline-Stil, Inhalt in `<main>`, kein JavaScript, nichts Externes.
  Listenpunkte stehen je auf einer eigenen Zeile, verschachtelte Punkte mit Einrückung, so dass
  auch ein naives Entfernen aller Tags die Zeilen und die Verschachtelung des Markdown behält.
- Pfade `ai/<bereich>/<id>.html`, `ai/<bereich>/index.html`, Gruppenseiten `.html`, Wurzel
  `ai/index.html`; alle Links absolute `https://www.stnewhorizons.org/ai/....html`. Fußzeilen-Link
  der 9 Seiten, `llms.txt` und Navigationstext zeigen auf `/ai/index.html`. Kein `.md` mehr in `ai/`
  (der Volllauf löscht `ai/` vorher). `sitemap.xml` listet die `.html`-Seiten.
- Prüfungen: (b) Größe auf der fertigen HTML-Datei; die Teilung misst ebenfalls die fertige
  HTML-Datei (eine Funktion `finalPage()` für Messen und Schreiben). (c) liest die `href` aus dem
  HTML, kein relativer Link, jede Seite genau ein Canonical auf sich selbst. (d) neu: kein rohes
  HTML im Zwischen-Markdown, keine Wandler-Meldung, HTML wohlgeformt (nur die erzeugten Tags,
  balanciert, kein nacktes `<`, `>`, `&`). (e) auf dem geschriebenen HTML.
- `Caddyfile`: `.md`-Regel entfernt; die `no-cache`-Regel der Wiki-Seiten (`*.html`, `/`) nimmt
  `/ai/*` aus, so hat jede Spiegelseite genau ein `Cache-Control: public, max-age=3600,
  must-revalidate`; HTML kommt von `file_server` als `text/html; charset=utf-8`. Alte
  `.md`-Adressen unter `/ai/` (Fußzeile bis jetzt, frühere Tests) leiten mit 301 auf die
  gleichnamige `.html`-Seite um. Geprüft mit `caddy validate` und einem lokalen Caddy (Docker)
  über dem Repo: Spiegelseiten, `/ai/`, `llms.txt`, `robots.txt`, `sitemap.xml` und die
  Wiki-Seiten tragen je genau einen passenden `Cache-Control` und den Zeichensatz.
- Lauf `--strict`: Exit 0, (a)-(e) grün, zwei Läufe byte-gleich. Vorher (Markdown) -> nachher
  (HTML): 22.277 -> 22.328 Seiten, 72.286.373 -> 110.527.612 Bytes (+53 %; Seitenrahmen rund
  560 Bytes je Seite, `<li>`/`<strong>`/`<a href>` statt `- `/`**`/`[]()`), Median 2.440 ->
  3.928 Bytes, größte Seite 48.623 (`events/STH_hero_age.1000.md`) -> 49.087
  (`policies/diplomatic_stance.html`), geteilte Einträge 11 -> 25 (Teildateien 23 -> 51),
  Gruppenseiten 472 -> 495 (davon Teilseiten 34 -> 37). Links zwischen Spiegelseiten als
  `<a href>`: 235.865, alle auflösbar, 0 relativ, 0 auf `.md`.
- Nicht geprüft: ob ChatGPT und Gemini mit der HTML-Fassung zurechtkommen. Das zeigt erst der
  nächste Test nach dem Push. Unverändert offen: Ein fehlender Pfad unter `/ai/` liefert weiter
  die Wiki-Startseite mit 200 (`try_files ... /index.html`) statt 404.

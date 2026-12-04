# sth_start.24

- **Type:** Event
- **ID:** `sth_start.24`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.24](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.24 - Relics handed out"*
- **If the following is true:**
  - Country flag *"tellarian_technocracy"* is set
  - Sth Mirror Maps: **no**
- **Then do:**
  - Add Relic: colAndor Scrolls
- **If the following is true:**
  - Country flag *"ferengi_alliance"* is set
  - Sth Mirror Maps: **no**
- **Then do:**
  - Add Relic: Rules of Acquisition
- **If the following is true:**
  - Country flag *"betazoid_houses"* is set
  - Sth Mirror Maps: **no**
- **Then do:**
  - Add Relic: Sacred Chalice of Rixx
- **If the following is true:**
  - Country flag *"klingon_empire"* is set
  - Sth Mirror Maps: **no**
- **Then do:**
  - Add Relic: Sabak's Armour
  - Add Relic: Torch of G'boj
  - Add Relic: Order of the Basai
  - Add Relic: Order of the Bat'leth
  - Add Relic: Yan-Isleth

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

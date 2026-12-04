# STH_fix.151

- **Type:** Event
- **ID:** `STH_fix.151`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.151](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **If the following is true:**
    - **None of these:**
      - Country flag *"the_borg_collective"* is set
      - Country flag *"undine_vanguard"* is set
      - Country flag *"machine_race"* is set
      - Country flag *"andine_illuminatus"* is set
      - Country flag *"medusan"* is set
  - **Then do:**
    - **Give Technology:**
      - Tech: Graviton Field Emitting Pylons
      - Message: **no**
    - **Give Technology:**
      - Tech: Starbase Graviton Scanner
      - Message: **no**
  - **If the following is true:**
    - **None of these:**
      - Country flag *"undine_vanguard"* is set
      - Country flag *"andine_illuminatus"* is set
      - Country flag *"machine_race"* is set
      - Country flag *"sheliak_corporate"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"kessok_heliolatry"* is set
  - **Then do:**
    - **Give Technology:**
      - Tech: Jevonite Jewellery
      - Message: **no**
  - **If the following is true:**
    - Unique Ships Graphical Culture: **no**
    - **None of these:**
      - Country flag *"the_dominion"* is set
      - Country flag *"cardassian_union"* is set
  - **Then do:**
    - **Give Technology:**
      - Tech: Transorbital Fighter Craft
      - Message: **no**
  - **If the following is true:**
    - **None of these:**
      - Country flag *"gorn_empire"* is set
      - Country flag *"undine_vanguard"* is set
      - Country flag *"andine_illuminatus"* is set
      - Country flag *"machine_race"* is set
      - Country flag *"kessok_heliolatry"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"sheliak_corporate"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"medusan_corporium"* is set
  - **Then do:**
    - **Give Technology:**
      - Tech: Interstellar Health Organisation
      - Message: **no**
    - **Give Technology:**
      - Tech: Subspace Differential Sensors
      - Message: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

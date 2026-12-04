# STH_fix.37

- **Type:** Event
- **ID:** `STH_fix.37`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.37](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.37)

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

- Ensure Symbionts Exist: **yes**
- Set variable *"trill_symbiont_count"* = 0
- **Create a new country:**
  - Name: Trill Symbiosis Commission
  - Type: Agency
  - Authority: Agency
  - Civics: Root
  - Species: Event Target:TrillSpecies
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Trill.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - purple
      - black
      - null
      - null
  - Ethos: Root
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"trill_symbiosis_commission"*
    - Set country flag *"trill_symbiosis_commission"*
    - Establish Communications No Message: Root
- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_symbiosis_commission"* is set
  - Establish Communications No Message: Root.Owner

## Flags set by this event

`trill_symbiosis_commission`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

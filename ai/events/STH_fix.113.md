# STH_fix.113

- **Type:** Event
- **ID:** `STH_fix.113`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.113](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.113)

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

- Remember this as target *"event_target:q_continuum_start"*
- **Create a new country:**
  - Name: Q Continuum
  - Type: Q Continuum
  - Authority: Agency
  - Species: Event Target:HumanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Q Continuum.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - red
      - red
      - null
      - null
  - Ethos: Event Target:Q Continuum Start
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"q_continuum"*
    - Set country flag *"q_continuum"*
    - Establish Communications No Message: Event Target:Q Continuum Start
- **Every Playable Country:**
  - Establish Communications No Message: Event Target:Q Continuum

## Flags set by this event

`q_continuum`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

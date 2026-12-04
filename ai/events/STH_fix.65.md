# STH_fix.65

- **Type:** Event
- **ID:** `STH_fix.65`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.65](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.65)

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

- Ensure Hologram Species Exist: **yes**
- **Create a new species:**
  - Name: Hologram
  - Plural: Holograms
  - Class: TREKHEROES
  - Namelist: Human
  - **Traits:**
    - Trait: Holographic Lifeform
  - **Effect:**
    - Set species flag *"holographic_species"*
    - *@prev = true*
    - Change Species Portrait: Human
    - Remember this as target *"holographicSpecies"*
- Set Built Species: Event Target:HolographicSpecies

## Flags set by this event

`holographic_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

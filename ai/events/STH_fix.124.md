# STH_fix.124

- **Type:** Event
- **ID:** `STH_fix.124`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.124](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.124)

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

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - Establish Communications: Root
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"32"* is set
      - `_starfleet_admiral = true`
    - Remember this as target *"32"*
    - `_starfleet_admiral = true`
  - Assign leader: Target "32 starfleet admiral"
  - **Set Subject Of:**
    - Who: Root
    - Preset: Preset Agency
- Gain 100 intel on Target "32 united federation of planets"
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: Preset Agency
  - **Set Agreement Preset:**
    - Preset: Preset Agency
    - Apply Terms: **yes**
- Gain 100 intel on Target "32 united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

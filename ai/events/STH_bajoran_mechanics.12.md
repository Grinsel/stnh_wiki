# STH_bajoran_mechanics.12

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.12`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.12](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"bajoranRanjen"* is set
- **Then do:**
  - **Create a new leader:**
    - Name:
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Background Ethic: Spiritualist
    - +2 Skill
    - **Effect:**
      - Make Ranjen: **yes**
  - **Create a new leader:**
    - Name:
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Background Ethic: Spiritualist
    - +2 Skill
    - **Effect:**
      - Make Ranjen: **yes**
      - Remember this as target *"bajoranRanjen2"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

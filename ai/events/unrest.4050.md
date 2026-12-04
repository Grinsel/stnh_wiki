# unrest.4050

- **Type:** Event
- **ID:** `unrest.4050`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4050](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4050)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `unrest_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - **Random Owned Species:**
    - **Where:**
      - Species flag *"rebellion_species"* is set
      - *@root = true*
    - Remember this as target *"rebellion_species"*
- **If the following is true:**
  - **Not:** Target "rebellion species" exists
- **Then do:**
  - Deduce Planetary Separatism Species: **yes**
- Remember this as target *"revolt_situation"*
- Ask Empire If They Want This Revolt: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

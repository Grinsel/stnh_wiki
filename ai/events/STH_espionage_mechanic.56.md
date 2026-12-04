# STH_espionage_mechanic.56

- **Type:** Event
- **ID:** `STH_espionage_mechanic.56`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.56](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.56)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage_mechanic.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Sth Talshiar Agent Unrest
      - `days = 100`
    - Remember this globally as target *"sth_talshiar_agent_unrest"*

## Flags set by this event

`sth_talshiar_agent_unrest`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Raid on Smugglers

- **Type:** Event
- **ID:** `observation.302`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.302](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.302)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Raid on Smugglers (text key `observation.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `observation_events.txt`

## Description

In a lightning raid, our ground forces stormed the smuggler outpost on \[pre_ftl_planet.GetName\]. After a brief firefight, the surviving criminals were arrested and transported into orbit. The empty building was then vaporized by demolition charges.

Cultural contamination is believed to have been minimal, and our forces also confiscated a large amount of illegal contraband. The profits from this seizure have been added to our treasury.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Remove planet flag *"smuggler_outpost_planet"*
  - **The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

## Options (1)

1. A significant victory.

## Option 1 of 1: A significant victory.

Button text key: `observation.302.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 12`
    - `min = 150`
    - `max = 2000`
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 12`
    - `min = 150`
    - `max = 2000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

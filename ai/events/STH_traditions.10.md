# STH_traditions.10

- **Type:** Event
- **ID:** `STH_traditions.10`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.10](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tradition_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Has Active Tradition: Emergency Plexus Signal
- **Not:** Country flag *"adaptability_borg_5_reward_cd"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"adaptability_borg_5_reward_cd"* (10 days)
- **Ruler:**
  - **Randomly choose one of:**
    - **75:**
    - **25:**
      - **Modifier:**
        - `factor = 1.5`
        - **The root scope -> The source's source:**
          - Ship size is **Pyramid**
      - **Modifier:**
        - `factor = 2`
        - **The root scope -> The source's source:**
          - Ship size is **Sphere**
      - **Modifier:**
        - `factor = 2.5`
        - **The root scope -> The source's source:**
          - Ship size is **Diamond**
      - **Modifier:**
        - `factor = 3`
        - **The root scope -> The source's source:**
          - Ship size is **Cube**
      - **Modifier:**
        - `factor = 3.5`
        - **The root scope -> The source's source:**
          - Ship size is **Omega-Cube**
      - +100 Add Experience

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Flags set by this event

`adaptability_borg_5_reward_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

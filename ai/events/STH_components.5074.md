# STH_components.5074

- **Type:** Event
- **ID:** `STH_components.5074`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5074](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5074)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"sth_flagship_tactical_command_target"*
- **If the following is true:**
  - The source exists
  - **The source:**
    - The controller exists
- **Then do:**
  - **If the following is true:**
    - **The source -> The controller:**
      - Is Sth Flagship Federation Actor: **yes**
  - **Then do:**
    - Apply modifier **"Defensive Readiness"** for 180 days
  - **If the following is true:**
    - **The source -> The controller:**
      - Is Sth Flagship Klingon Actor: **yes**
  - **Then do:**
    - Apply modifier **"Warrior's Command"** for 180 days
  - **If the following is true:**
    - **The source -> The controller:**
      - Is Sth Flagship Shadow Actor: **yes**
  - **Then do:**
    - Apply modifier **"Encrypted Ambush"** for 180 days
  - **If the following is true:**
    - **The source -> The controller:**
      - Is Sth Flagship Borg Actor: **yes**
  - **Then do:**
    - Apply modifier **"Collective Battle Coordination"** for 180 days
  - **If the following is true:**
    - **The source -> The controller:**
      - **None of these:**
        - Is Sth Flagship Federation Actor: **yes**
        - Is Sth Flagship Klingon Actor: **yes**
        - Is Sth Flagship Shadow Actor: **yes**
        - Is Sth Flagship Borg Actor: **yes**
  - **Then do:**
    - Apply modifier **"Tactical Analysis"** for 180 days
  - **The source:**
    - Remember this as target *"sth_flagship_tactical_command_fleet"*
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - **If the following is true:**
          - **Not:** Leader flag *"leader_assist_cooldown"* is set
        - **Then do:**
          - +75 Add Experience
        - **Set Timed Leader Flag:**
          - Flag: Leader Assist Cooldown
          - `days = 90`
    - **The controller:**
      - Remember this as target *"sth_flagship_tactical_command_country"*
      - **If the following is true:**
        - Is Sth Flagship Klingon Actor: **yes**
      - **Then do:**
        - Gain Unity +75
      - **If the following is true:**
        - Is Sth Flagship Borg Actor: **yes**
      - **Then do:**
        - Gain Engineering Research +50
      - **If the following is true:**
        - **None of these:**
          - Is Sth Flagship Klingon Actor: **yes**
          - Is Sth Flagship Borg Actor: **yes**
      - **Then do:**
        - Gain Unity +50
      - Trigger event [STH_components.5075](https://www.stnewhorizons.org/ai/events/STH_components.5075.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_sth_flagship_tactical_command`

## Triggers (1)

Events this event fires:

- [Tactical Command Net Established](https://www.stnewhorizons.org/ai/events/STH_components.5075.md) (`STH_components.5075`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_components.5074`](https://www.stnewhorizons.org/ai/events/STH_components.5074.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.5074`](https://www.stnewhorizons.org/ai/events/STH_components.5074.md) <- **this event**
- depth 1: [Tactical Command Net Established](https://www.stnewhorizons.org/ai/events/STH_components.5075.md) (`STH_components.5075`)

## Flags set by this event

`leader_assist_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

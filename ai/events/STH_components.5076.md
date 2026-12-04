# STH_components.5076

- **Type:** Event
- **ID:** `STH_components.5076`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5076](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5076)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"sth_flagship_diplomatic_mission_planet"*
- **If the following is true:**
  - The source exists
  - **The source:**
    - The controller exists
  - The owner exists
- **Then do:**
  - **The owner:**
    - Remember this as target *"sth_flagship_diplomatic_mission_target"*
    - Set country flag *"sth_flagship_diplomatic_mission_received"*
    - *@from = true*
    - `controller = true`
    - **If the following is true:**
      - **The source -> The controller:**
        - Is Sth Flagship Federation Actor: **yes**
    - **Then do:**
      - Apply opinion modifier *"opinion_sth_flagship_federation_diplomatic_mission"* towards The source -> The controller
      - **Add Trust:**
        - Who: From.Controller
        - `amount = 10`
    - **If the following is true:**
      - **The source -> The controller:**
        - Is Sth Flagship Klingon Actor: **yes**
    - **Then do:**
      - Apply opinion modifier *"opinion_sth_flagship_klingon_honour_visit"* towards The source -> The controller
      - **Add Trust:**
        - Who: From.Controller
        - `amount = 3`
    - **If the following is true:**
      - **The source -> The controller:**
        - Is Sth Flagship Shadow Actor: **yes**
    - **Then do:**
      - Apply opinion modifier *"opinion_sth_flagship_shadow_diplomatic_mission"* towards The source -> The controller
      - **Add Trust:**
        - Who: From.Controller
        - `amount = 1`
    - **If the following is true:**
      - **The source -> The controller:**
        - **None of these:**
          - Is Sth Flagship Federation Actor: **yes**
          - Is Sth Flagship Klingon Actor: **yes**
          - Is Sth Flagship Shadow Actor: **yes**
    - **Then do:**
      - Apply opinion modifier *"opinion_sth_flagship_diplomatic_mission"* towards The source -> The controller
      - **Add Trust:**
        - Who: From.Controller
        - `amount = 5`
  - **The source:**
    - Remember this as target *"sth_flagship_diplomatic_mission_fleet"*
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
      - Remember this as target *"sth_flagship_diplomatic_mission_country"*
      - **If the following is true:**
        - Is Sth Flagship Federation Actor: **yes**
      - **Then do:**
        - Gain Unity +100, Influence +5
      - **If the following is true:**
        - Is Sth Flagship Klingon Actor: **yes**
      - **Then do:**
        - Gain Unity +100
      - **If the following is true:**
        - Is Sth Flagship Shadow Actor: **yes**
      - **Then do:**
        - Gain Influence +10
        - Gain 10 intel on Target "sth flagship diplomatic mission target"
      - **If the following is true:**
        - **None of these:**
          - Is Sth Flagship Federation Actor: **yes**
          - Is Sth Flagship Klingon Actor: **yes**
          - Is Sth Flagship Shadow Actor: **yes**
      - **Then do:**
        - Gain Unity +75, Influence +5
      - Trigger event [STH_components.5077](https://www.stnewhorizons.org/ai/events/STH_components.5077.md)
  - **The owner:**
    - Trigger event [STH_components.5078](https://www.stnewhorizons.org/ai/events/STH_components.5078.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_sth_flagship_diplomatic_mission`

## Triggers (2)

Events this event fires:

- [Diplomatic Mission Complete](https://www.stnewhorizons.org/ai/events/STH_components.5077.md) (`STH_components.5077`) - from the event's own effects (not a specific option)
- [Flagship Diplomatic Visit](https://www.stnewhorizons.org/ai/events/STH_components.5078.md) (`STH_components.5078`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md) <- **this event**
- depth 1: [Diplomatic Mission Complete](https://www.stnewhorizons.org/ai/events/STH_components.5077.md) (`STH_components.5077`)
- depth 1: [Flagship Diplomatic Visit](https://www.stnewhorizons.org/ai/events/STH_components.5078.md) (`STH_components.5078`)

## Flags set by this event

`leader_assist_cooldown`, `sth_flagship_diplomatic_mission_received`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

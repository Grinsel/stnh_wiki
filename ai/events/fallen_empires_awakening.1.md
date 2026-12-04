# fallen_empires_awakening.1

- **Type:** Event
- **ID:** `fallen_empires_awakening.1`
- **Listed in:** [Events > fallen_empires_awakening](https://www.stnewhorizons.org/ai/events/groups/fallen-empires-awakening.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.1](https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires_awakening` (faction: generic, category: misc, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_awakening_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 90

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Sleepers Awake: \[This.GetName\] \[GetDate\]"*
- Set global flag *"sleepers_awake_happened"*
- **Randomly choose one of:**
  - **90:**
  - **10:**
    - **Pick a random country:**
      - **Where:**
        - Is Sth Fallen Empire: **yes**
        - Country flag *"stnh_sleeping_giant"* is set
      - Stnh Make Awakened Giant: **yes**
      - Gain Minerals +20000, Energy Credits +35000, Influence +1000
      - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) after 5 days
      - Remember this as target *"awakened_empire_temp"*
      - **For every country:**
        - **Where:**
          - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
          - **Not:** Has communications with Target "awakened empire temp"
          - **Not:** Is the same as Target "awakened empire temp"
        - Establish Communications No Message: Event Target:Awakened Empire Temp
        - **Target "awakened empire temp":**
          - Remember this as target *"contact_empire"*
        - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)
      - **For every country:**
        - **Where:**
          - Is a normal country
        - Trigger event [fallen_empires_awakening.2](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggered By (2)

Events that fire this event:

- [\[outraged_FE.GetName\]](https://www.stnewhorizons.org/ai/events/planet_destruction.610.md) (`planet_destruction.610`) - via its own effects (not a specific option)
- [`STH_fix.123`](https://www.stnewhorizons.org/ai/events/STH_fix.123.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`) - from the event's own effects (not a specific option)
- [Sleepers Awake](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2.md) (`fallen_empires_awakening.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md) <- **this event**

## Flags set by this event

`sleepers_awake_happened`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# pirate.49

- **Type:** Event
- **ID:** `pirate.49`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.49](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Country flag *"birth_of_piracy"* is set
- **Not:** Country flag *"pirates_spawned"* is set
- **For any system within borders where:**
  - **Any System Planet:**
    - **Planet Resource Compare:**
      - Resource: Trade
      - Value: more than 1000

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **200:**
  - **10:**
    - Set country flag *"pirates_spawned"* (3600 days)
    - **Random System Within Border:**
      - **Where:**
        - **Any System Planet:**
          - **Planet Resource Compare:**
            - Resource: Trade
            - Value: more than 100
      - **Weights:**
        - `base = 1`
        - **Modifier:**
          - `factor = 1600`
        - **Modifier:**
          - `factor = 800`
        - **Modifier:**
          - `factor = 400`
        - **Modifier:**
          - `factor = 100`
      - Remember this as target *"pirate_system"*
    - **If the following is true:**
      - **Not:** Has **Gestalt Consciousness** ethic
    - **Then do:**
      - Trigger event [pirate.50](https://www.stnewhorizons.org/ai/events/pirate.50.md)
    - **If the following is true:**
      - Is a Hive Mind
    - **Then do:**
      - Trigger event [pirate.52](https://www.stnewhorizons.org/ai/events/pirate.52.md)
    - **If the following is true:**
      - Is a Machine Empire
    - **Then do:**
      - Trigger event [pirate.55](https://www.stnewhorizons.org/ai/events/pirate.55.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_pirate_spawn`

## Triggers (3)

Events this event fires:

- [Pirates Sighted!](https://www.stnewhorizons.org/ai/events/pirate.50.md) (`pirate.50`) - from the event's own effects (not a specific option)
- [`pirate.52`](https://www.stnewhorizons.org/ai/events/pirate.52.md) - from the event's own effects (not a specific option)
- [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md) <- **this event**
- depth 1: [Pirates Sighted!](https://www.stnewhorizons.org/ai/events/pirate.50.md) (`pirate.50`)
- depth 1: [`pirate.52`](https://www.stnewhorizons.org/ai/events/pirate.52.md)
- depth 1: [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md)
- depth 2: [Rogue Drone Raiding](https://www.stnewhorizons.org/ai/events/pirate.53.md) (`pirate.53`)
- depth 2: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.54.md) (`pirate.54`)
- depth 2: [Corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.56.md) (`pirate.56`)
- depth 2: [Organic Pirates](https://www.stnewhorizons.org/ai/events/pirate.57.md) (`pirate.57`)

## Flags set by this event

`pirates_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

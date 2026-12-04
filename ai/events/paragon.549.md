# paragon.549

- **Type:** Event
- **ID:** `paragon.549`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.549](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.549)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Requires Paragon DLC
- Country type is **Fail text**
- The source exists
- **The source:**
  - Is Pool Leader: **no**
  - **Not:** Leader Class: Envoy
  - Leader Years Of Service: at least 2
  - **None of these:**
    - Leader flag *"leader_death_events_blocked"* is set
    - Leader flag *"trill_host_joined"* is set
    - Has trait **Trill Symbiont**
  - **Or:**
    - Has Base Skill: at least 4
    - Is the ruler
    - Leader flag *"renowned_leader"* is set
    - Leader flag *"legendary_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **80:**
    - **Modifier:**
      - `factor = 0`
      - **The source:**
        - Is the ruler
    - **Modifier:**
      - `factor = 5`
      - Country flag *"recently_had_leader_funeral"* is set
  - **0:**
    - **Modifier:**
      - `add = 1000`
      - **The source:**
        - Is the ruler
    - **Modifier:**
      - `add = 10`
      - **The source:**
        - Is Councilor: **yes**
    - **Modifier:**
      - `add = 10`
      - **The source:**
        - Leader flag *"renowned_leader"* is set
    - **Modifier:**
      - `add = 20`
      - **The source:**
        - Leader flag *"legendary_leader"* is set
    - **Modifier:**
      - `add = 10`
      - **The source:**
        - Has Base Skill: at least 4
    - **Modifier:**
      - `add = 20`
      - **The source:**
        - Has Base Skill: at least 6
    - **Modifier:**
      - `add = 30`
      - **The source:**
        - Has Base Skill: at least 8
    - **Modifier:**
      - `add = 40`
      - **The source:**
        - Has Base Skill: at least 10
    - **Modifier:**
      - `add = 10`
      - **The source:**
        - Leader Years Of Service: at least 10
    - **Modifier:**
      - `add = 50`
      - **The source:**
        - Leader Years Of Service: at least 25
    - **Modifier:**
      - `add = 100`
      - **The source:**
        - Leader Years Of Service: at least 50
    - **Modifier:**
      - `add = 300`
      - **The source:**
        - Leader Years Of Service: at least 100
    - Set country flag *"recently_had_leader_funeral"* (5 years)
    - **Create a new country:**
      - Name: NAME Dead Leader Country
      - Type: Faction
      - Auto Delete: **yes**
    - **The newly created country:**
      - **Clone a leader:**
        - **Target:** from
        - **Effect:**
          - Set Immortal: **yes**
          - Remember this as target *"dead_leader_clone"*
    - **The newly created leader:**
      - Transfer ownership to: The root scope
      - Exile leader as: dead_leader_clone_exile
      - Set Years Served: From
      - **If the following is true:**
        - **The source:**
          - Is the ruler
      - **Then do:**
        - Set leader flag *"was_ruler_before_death"*
    - **If the following is true:**
      - Is not a Gestalt Consciousness
    - **Then do:**
      - **The source:**
        - Set leader flag *"use_unspecific_death_reason"*
      - Trigger event [paragon.550](https://www.stnewhorizons.org/ai/events/paragon.550.md)
    - **Otherwise, if:**
      - Is a Hive Mind
    - **Then do:**
      - **The source:**
        - Set leader flag *"use_unspecific_death_reason"*
      - Trigger event [paragon.571](https://www.stnewhorizons.org/ai/events/paragon.571.md)
    - **Otherwise, if:**
      - **The source:**
        - **The species:**
          - **Or:**
            - Species class is **Mechanical**
            - Species class is **Machine**
    - **Then do:**
      - **The source:**
        - Set leader flag *"use_unspecific_death_reason"*
      - Trigger event [paragon.570](https://www.stnewhorizons.org/ai/events/paragon.570.md)
    - **Otherwise:**
      - **Target "dead leader clone":**
        - **Kill leader:**
          - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death_notify`

## Triggers (3)

Events this event fires:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - from the event's own effects (not a specific option)
- [Servitude in Death](https://www.stnewhorizons.org/ai/events/paragon.570.md) (`paragon.570`) - from the event's own effects (not a specific option)
- [The \[root.GetGestaltEntityName\] Endures](https://www.stnewhorizons.org/ai/events/paragon.571.md) (`paragon.571`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md) <- **this event**
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 1: [Servitude in Death](https://www.stnewhorizons.org/ai/events/paragon.570.md) (`paragon.570`)
- depth 1: [The \[root.GetGestaltEntityName\] Endures](https://www.stnewhorizons.org/ai/events/paragon.571.md) (`paragon.571`)
- depth 2: [A Public Funeral](https://www.stnewhorizons.org/ai/events/paragon.551.md) (`paragon.551`)
- depth 2: [A Private Funeral](https://www.stnewhorizons.org/ai/events/paragon.552.md) (`paragon.552`)
- depth 2: [An Awaited Death](https://www.stnewhorizons.org/ai/events/paragon.553.md) (`paragon.553`)
- depth 2: [From Matter to Matter](https://www.stnewhorizons.org/ai/events/paragon.554.md) (`paragon.554`)
- depth 2: [A Somber Departure](https://www.stnewhorizons.org/ai/events/paragon.555.md) (`paragon.555`)
- depth 2: [A Distinguished Farewell](https://www.stnewhorizons.org/ai/events/paragon.556.md) (`paragon.556`)
- depth 2: [Foundation](https://www.stnewhorizons.org/ai/events/paragon.557.md) (`paragon.557`)
- depth 2: [A Traditional Funeral](https://www.stnewhorizons.org/ai/events/paragon.558.md) (`paragon.558`)
- depth 2: [Silent Voyage](https://www.stnewhorizons.org/ai/events/paragon.559.md) (`paragon.559`)
- depth 2: [A Towering Figure](https://www.stnewhorizons.org/ai/events/paragon.560.md) (`paragon.560`)
- depth 2: [Name on the Wall](https://www.stnewhorizons.org/ai/events/paragon.561.md) (`paragon.561`)
- depth 2: [Landmark](https://www.stnewhorizons.org/ai/events/paragon.562.md) (`paragon.562`)
- depth 2: [New Life](https://www.stnewhorizons.org/ai/events/paragon.563.md) (`paragon.563`)

## Flags set by this event

`recently_had_leader_funeral`, `use_unspecific_death_reason`, `was_ruler_before_death`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

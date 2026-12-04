# STH_components.4000

- **Type:** Event
- **ID:** `STH_components.4000`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4000](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source's source:**
  - The leader exists
  - **The leader:**
    - **None of these:**
      - Has trait **On an Expedition**
      - Leader flag *"fed_narendra_leader"* is set
  - Has Escape Pod Mechanic: **yes**
  - **Not:** Has active modifier **Rescue Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source's source:**
    - The leader exists
- **Then do:**
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 10`
        - **The source's source:**
          - **The leader:**
            - Is Hero: **yes**
      - **The source's source:**
        - Remember this as target *"destroyed_escape_pod_ship"*
        - **The leader:**
          - Remember this as target *"escape_pod_leader"*
          - **Set Timed Leader Flag:**
            - Flag: Escape Pod Leader
            - `days = 3`
          - Unassign leader
      - Trigger event [STH_components.4001](https://www.stnewhorizons.org/ai/events/STH_components.4001.md) after 1 days
    - **40:**
      - Trigger event [STH_components.4002](https://www.stnewhorizons.org/ai/events/STH_components.4002.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Triggers (2)

Events this event fires:

- [\[escape_pod_leader.GetName\] rescued from the destruction of \[destroyed_escape_pod_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_components.4001.md) (`STH_components.4001`) - from the event's own effects (not a specific option)
- [\[FROMFROMFROM.GetName\] destroyed with no survivors](https://www.stnewhorizons.org/ai/events/STH_components.4002.md) (`STH_components.4002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.4000`](https://www.stnewhorizons.org/ai/events/STH_components.4000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.4000`](https://www.stnewhorizons.org/ai/events/STH_components.4000.md) <- **this event**
- depth 1: [\[escape_pod_leader.GetName\] rescued from the destruction of \[destroyed_escape_pod_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_components.4001.md) (`STH_components.4001`)
- depth 1: [\[FROMFROMFROM.GetName\] destroyed with no survivors](https://www.stnewhorizons.org/ai/events/STH_components.4002.md) (`STH_components.4002`)

## Flags set by this event

`escape_pod_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

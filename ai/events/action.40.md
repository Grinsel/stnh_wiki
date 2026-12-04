# action.40

- **Type:** Event
- **ID:** `action.40`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.40](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.40)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Fleet flag *"Borg_Assimilation_Fleet"* is set
  - Fleet flag *"borg_assimilation_fleet_1"* is set
- **The owner:**
  - Is a normal country
- **The source:**
  - **Any one of:**
    - **All of:**
      - space_owner exists
      - **Space Owner:**
        - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
        - **Not:** Has communications with The root scope -> The owner
    - **Any Neighbor System:**
      - space_owner exists
      - **Space Owner:**
        - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
        - **Not:** Has communications with The root scope -> The owner

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - space_owner exists
    - **Space Owner:**
      - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
      - **Not:** Has communications with The root scope -> The owner
  - **Then do:**
    - **Space Owner:**
      - Remember this as target *"contact_empire"*
  - **Otherwise:**
    - **Random Neighbor System:**
      - **Where:**
        - space_owner exists
        - **Space Owner:**
          - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
          - **Not:** Has communications with The root scope -> The owner
      - **Space Owner:**
        - Remember this as target *"contact_empire"*
- **The owner:**
  - Establish Communications No Message: Event Target:Contact Empire
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`action.40`](https://www.stnewhorizons.org/ai/events/action.40.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

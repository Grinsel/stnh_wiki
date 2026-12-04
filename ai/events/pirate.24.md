# pirate.24

- **Type:** Event
- **ID:** `pirate.24`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.24](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.24)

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

- **The source:**
  - Country type is **Pirate**
  - Has communications with The root scope
- **The source (3rd level):**
  - Ship size is **Asteroid Outpost**
  - **Not:** Fleet flag *"pirate_home_system_fleet"* is set
- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"pirate_slayers"*
- **If the following is true:**
  - Country flag *"rogue_jem_hadar"* is set
- **Then do:**
  - Trigger event [pirate.28](https://www.stnewhorizons.org/ai/events/pirate.28.md)
- **Otherwise:**
  - Trigger event [pirate.25](https://www.stnewhorizons.org/ai/events/pirate.25.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Pirate Station Raided](https://www.stnewhorizons.org/ai/events/pirate.25.md) (`pirate.25`) - from the event's own effects (not a specific option)
- [Rogue Jem'Hadar Station Destroyed](https://www.stnewhorizons.org/ai/events/pirate.28.md) (`pirate.28`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md) <- **this event**
- depth 1: [Pirate Station Raided](https://www.stnewhorizons.org/ai/events/pirate.25.md) (`pirate.25`)
- depth 1: [Rogue Jem'Hadar Station Destroyed](https://www.stnewhorizons.org/ai/events/pirate.28.md) (`pirate.28`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

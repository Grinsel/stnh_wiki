# pirate.13

- **Type:** Event
- **ID:** `pirate.13`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.13](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.13)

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

- **Not:** Global flag *"privateers_destroyed"* is set
- Country type is **Fail text**
- **The source:**
  - Country type is **Pirate**
  - Has communications with The root scope
- **The source (3rd level):**
  - Fleet flag *"pirate_home_system_fleet"* is set
- **The source's source -> The star system:**
  - Star flag *"pirate_home_system"* is set
  - **None of the following:**
    - **For any fleet in system where:**
      - Fleet flag *"pirate_home_system_fleet"* is set
      - **Not:** Is the same as The source (3rd level)

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"killer_fleet"*
- Trigger event [pirate.15](https://www.stnewhorizons.org/ai/events/pirate.15.md)

## Triggers (1)

Events this event fires:

- [Pirate Haven Destroyed](https://www.stnewhorizons.org/ai/events/pirate.15.md) (`pirate.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`pirate.13`](https://www.stnewhorizons.org/ai/events/pirate.13.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.13`](https://www.stnewhorizons.org/ai/events/pirate.13.md) <- **this event**
- depth 1: [Pirate Haven Destroyed](https://www.stnewhorizons.org/ai/events/pirate.15.md) (`pirate.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

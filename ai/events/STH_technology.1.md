# STH_technology.1

- **Type:** Event
- **ID:** `STH_technology.1`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Playable Borg Country: **no**
- Is a normal country
- Last Increased Tech: The Divergent Path OR Last Increased Tech: Next-Level Destroyer Prototype OR Last Increased Tech: Galactic Sponsorship Programme

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Does not have a drone authority
  - Last Increased Tech: The Divergent Path
- **Then do:**
  - Trigger event [STH_technology.1009](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md)
- **If the following is true:**
  - Last Increased Tech: Next-Level Destroyer Prototype
- **Then do:**
  - Trigger event [STH_technology.1100](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md)
- **If the following is true:**
  - Last Increased Tech: Galactic Sponsorship Programme
- **Then do:**
  - Trigger event [STH_technology.1405](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md)

## Triggers (3)

Events this event fires:

- [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`) - from the event's own effects (not a specific option)
- [Destroyer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md) (`STH_technology.1100`) - from the event's own effects (not a specific option)
- [Galactic Sponsorship](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md) (`STH_technology.1405`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md) <- **this event**
- depth 1: [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`)
- depth 1: [Destroyer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md) (`STH_technology.1100`)
- depth 1: [Galactic Sponsorship](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md) (`STH_technology.1405`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

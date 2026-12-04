# STH_relics_flavour.200

- **Type:** Event
- **ID:** `STH_relics_flavour.200`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.200](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_relics_flavour.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"doomsdayfrag1"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.201](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.201.md)
- **If the following is true:**
  - Country flag *"doomsdayfrag1"* is set
  - **Not:** Country flag *"doomsdayfrag2"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.202](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md)
- **If the following is true:**
  - Country flag *"doomsdayfrag1"* is set
  - Country flag *"doomsdayfrag2"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.203](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md)

## Triggers (3)

Events this event fires:

- [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.201.md) (`STH_relics_flavour.201`) - from the event's own effects (not a specific option)
- [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md) (`STH_relics_flavour.202`) - from the event's own effects (not a specific option)
- [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md) (`STH_relics_flavour.203`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_relics_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md) <- **this event**
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.201.md) (`STH_relics_flavour.201`)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md) (`STH_relics_flavour.202`)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md) (`STH_relics_flavour.203`)
- depth 2: [Doomsday fragment destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) (`STH_relics_flavour.204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

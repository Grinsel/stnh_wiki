# Space Pirates

- **Type:** Event
- **ID:** `pirate.5`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.5](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `pirate.5.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Custom Pirates: **no**
- **Then do:**
  - Trigger event [pirate.1](https://www.stnewhorizons.org/ai/events/pirate.1.md) after 1 days (random delay up to 30 days)
  - Stop processing
- **If the following is true:**
  - Is Borg Empire: **yes**
- **Then do:**
  - Trigger event [pirate.6](https://www.stnewhorizons.org/ai/events/pirate.6.md) after 1 days (random delay up to 30 days)
  - Stop processing
- **If the following is true:**
  - Has authority type **Machine Intelligence**
- **Then do:**
  - Trigger event [pirate.7](https://www.stnewhorizons.org/ai/events/pirate.7.md) after 1 days (random delay up to 30 days)
  - Stop processing
- **If the following is true:**
  - Country flag *"the_dominion"* is set
  - Target "jemHadarSpecies" exists
- **Then do:**
  - Trigger event [pirate.8](https://www.stnewhorizons.org/ai/events/pirate.8.md) after 1 days (random delay up to 30 days)

## Triggers (4)

Events this event fires:

- [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.1.md) (`pirate.1`) - from the event's own effects (not a specific option)
- [Rogue Units](https://www.stnewhorizons.org/ai/events/pirate.6.md) (`pirate.6`) - from the event's own effects (not a specific option)
- [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.7.md) (`pirate.7`) - from the event's own effects (not a specific option)
- [Rogue Jem'Hadar](https://www.stnewhorizons.org/ai/events/pirate.8.md) (`pirate.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`) <- **this event**
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.1.md) (`pirate.1`)
- depth 1: [Rogue Units](https://www.stnewhorizons.org/ai/events/pirate.6.md) (`pirate.6`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.7.md) (`pirate.7`)
- depth 1: [Rogue Jem'Hadar](https://www.stnewhorizons.org/ai/events/pirate.8.md) (`pirate.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Tomed Incident

- **Type:** Event
- **ID:** `STH_tomed.16`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.16](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.16)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_tomed.16.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_tomed_incident_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"tomed_attacked_colony"*
- Set planet flag *"tomed_attacked_colony"*
- **The owner:**
  - Trigger event [STH_tomed.20](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) after 7 days (random delay up to 2 days)
- **The owner:**
  - Trigger event [STH_tomed.40](https://www.stnewhorizons.org/ai/events/STH_tomed.40.md)
- +85 Add Planet Devastation
- Apply modifier **"This Planet Burns"** for 600 days

## Triggered By (2)

Events that fire this event:

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) - via option 2 "Prepare an attack!"
- [`STH_tomed.15`](https://www.stnewhorizons.org/ai/events/STH_tomed.15.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - from the event's own effects (not a specific option)
- [Planet \[tomed_attacked_colony.GetName\] attacked](https://www.stnewhorizons.org/ai/events/STH_tomed.40.md) (`STH_tomed.40`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`) <- **this event**

## Flags set by this event

`tomed_attacked_colony`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

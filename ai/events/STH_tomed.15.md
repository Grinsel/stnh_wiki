# STH_tomed.15

- **Type:** Event
- **ID:** `STH_tomed.15`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.15](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tomed_incident_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"tomed_attack_complete"* is set
- Global flag *"tomed_attack_ongoing"* is set
- Fleet flag *"tomed_incident_planet2_fleet"* is set
- **FROM:**
  - Planet flag *"tomed_incident_planet2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Trigger event [STH_tomed.16](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.20](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) after 2 days (random delay up to 1 days)
- Set global flag *"tomed_attack_complete"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_tomed.17](https://www.stnewhorizons.org/ai/events/STH_tomed.17.md) after 4 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

## Triggers (3)

Events this event fires:

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`) - from the event's own effects (not a specific option)
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.17.md) (`STH_tomed.17`) - from the event's own effects (not a specific option)
- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.15`](https://www.stnewhorizons.org/ai/events/STH_tomed.15.md) <- **this event**

## Flags set by this event

`tomed_attack_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

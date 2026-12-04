# STH_caretaker.0

- **Type:** Event
- **ID:** `STH_caretaker.0`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.0](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_caretaker_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Global flag *"stnh_no_events_mode"* is set
- Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set
- **Not:** Country flag *"united_federation_of_planets"* is set
- Has researched **Cruiser Blueprints** OR Has researched **Reman Design Principles Incorporation**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 75
- **The owner:**
  - **Any Planet Within Border:**
    - Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: The Badlands OR Has Carrier Flag: Bassen Rift OR Has Carrier Flag: Altamid Planet
- **Not:** Global flag *"caretaker_event_in_progress"* is set
- **None of these:**
  - Country flag *"caretaker_event_complete"* is set
  - Country flag *"caretaker_event_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_caretaker.1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) after 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md)
- depth 9: [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`)
- depth 10: [`STH_caretaker.0`](https://www.stnewhorizons.org/ai/events/STH_caretaker.0.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

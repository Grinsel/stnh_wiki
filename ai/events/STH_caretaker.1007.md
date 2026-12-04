# STH_caretaker.1007

- **Type:** Event
- **ID:** `STH_caretaker.1007`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1007](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_caretaker_events.txt`

## Trigger Conditions

The event can only fire if:

- First Contact Era: OR Next Generation Era: OR All Good Things Era:
- FROM exists
- **The owner:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - **The leader:**
      - Has trait **Nucleogenic Speed**
  - **Then do:**
    - Trigger event [STH_caretaker.156](https://www.stnewhorizons.org/ai/events/STH_caretaker.156.md) after 10 days (random delay up to 5 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

## Triggers (1)

Events this event fires:

- [`STH_caretaker.156`](https://www.stnewhorizons.org/ai/events/STH_caretaker.156.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_caretaker.1007`](https://www.stnewhorizons.org/ai/events/STH_caretaker.1007.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_caretaker.1007`](https://www.stnewhorizons.org/ai/events/STH_caretaker.1007.md) <- **this event**
- depth 1: [`STH_caretaker.156`](https://www.stnewhorizons.org/ai/events/STH_caretaker.156.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

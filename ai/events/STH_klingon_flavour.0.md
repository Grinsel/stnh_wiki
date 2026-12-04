# STH_klingon_flavour.0

- **Type:** Event
- **ID:** `STH_klingon_flavour.0`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.0](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_klingon_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Qonos Story Empire: **yes**
  - **For any owned fleet where:**
    - The leader exists
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The leader exists
    - Trigger event [STH_klingon_flavour.1](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) after 1000 days (random delay up to 720 days)
- **Otherwise:**
  - Trigger event [STH_klingon_flavour.0](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) after 7000 days (random delay up to 4500 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggered By (5)

Events that fire this event:

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) - via its own effects (not a specific option)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`) - via option 1 "Qapla'!"
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`) - via option 1 "Qapla'!"
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`) - via option 1 "Discipline must be enforced."
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`) - via option 1 "Qapla'!"

## Triggers (2)

Events this event fires:

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) - from the event's own effects (not a specific option)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`)
- depth 1: [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

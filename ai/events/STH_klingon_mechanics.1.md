# STH_klingon_mechanics.1

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **FROM:**
  - **Not:** Country flag *"klingon_rebel_house"* is set
- **For any country where:**
  - Country flag *"klingon_rebel_house"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_klingon_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_war`

## Triggers (1)

Events this event fires:

- [House Divided](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2.md) (`STH_klingon_mechanics.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1.md) <- **this event**
- depth 1: [House Divided](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2.md) (`STH_klingon_mechanics.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

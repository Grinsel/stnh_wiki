# STH_technology.9

- **Type:** Event
- **ID:** `STH_technology.9`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.9](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.9)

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
- **Not:** Country flag *"decision_tech_specialization_shield"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Shield Technology Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_shield"* is set
- **Then do:**
  - Trigger event [STH_technology.1001](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) after 2 days
  - Set country flag *"decision_tech_specialization_shield"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (1)

Events this event fires:

- [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_technology.9`](https://www.stnewhorizons.org/ai/events/STH_technology.9.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.9`](https://www.stnewhorizons.org/ai/events/STH_technology.9.md) <- **this event**
- depth 1: [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`)

## Flags set by this event

`decision_tech_specialization_shield`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

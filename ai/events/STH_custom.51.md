# STH_custom.51

- **Type:** Event
- **ID:** `STH_custom.51`
- **Listed in:** [Events > STH_custom](https://www.stnewhorizons.org/ai/events/groups/sth-custom.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.51](https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_custom` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_custom_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Fire On Action:**
  - On Action: On Three Month Tech Check
- Set country flag *"sth_custom_three_month_tech_check_done"*

## Triggered By (2)

Events that fire this event:

- [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md) - via its own effects (not a specific option)
- [`STH_custom.52`](https://www.stnewhorizons.org/ai/events/STH_custom.52.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md)
- depth 1: [`STH_custom.51`](https://www.stnewhorizons.org/ai/events/STH_custom.51.md) <- **this event**
- depth 2: [`STH_custom.52`](https://www.stnewhorizons.org/ai/events/STH_custom.52.md)

## Flags set by this event

`sth_custom_three_month_tech_check_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

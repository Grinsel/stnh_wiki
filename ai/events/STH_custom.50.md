# STH_custom.50

- **Type:** Event
- **ID:** `STH_custom.50`
- **Listed in:** [Events > STH_custom](https://www.stnewhorizons.org/ai/events/groups/sth-custom.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.50](https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_custom` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_custom_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Not:** Country flag *"sth_custom_three_month_tech_check_cd"* is set
- **Not:** Country flag *"sth_custom_three_month_tech_check_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Set country flag *"sth_custom_three_month_tech_check_cd"* (360 days)
  - Trigger event [STH_custom.51](https://www.stnewhorizons.org/ai/events/STH_custom.51.md) after 300 days (random delay up to 120 days)
- **Otherwise:**
  - Set country flag *"sth_custom_three_month_tech_check_cd"* (100 days)
  - Trigger event [STH_custom.51](https://www.stnewhorizons.org/ai/events/STH_custom.51.md) after 90 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_custom.51`](https://www.stnewhorizons.org/ai/events/STH_custom.51.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md) <- **this event**
- depth 1: [`STH_custom.51`](https://www.stnewhorizons.org/ai/events/STH_custom.51.md)
- depth 2: [`STH_custom.52`](https://www.stnewhorizons.org/ai/events/STH_custom.52.md)

## Flags set by this event

`sth_custom_three_month_tech_check_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

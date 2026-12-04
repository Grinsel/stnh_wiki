# STH_cardassian_flavour.30

- **Type:** Event
- **ID:** `STH_cardassian_flavour.30`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.30](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cardassian_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- Years passed: at least 1
- Years passed: fewer than 50
- **Not:** Country flag *"sth_cardassian_great_drought_started"* is set
- **Not:** Country flag *"sth_cardassian_great_drought_resolved"* is set
- The capital planet exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: at least 45
- **Then do:**
  - Set country flag *"sth_cardassian_great_drought_started"*
  - Trigger event [STH_cardassian_flavour.31](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) after 30 days (random delay up to 60 days)
- **Otherwise:**
  - **Randomly choose one of:**
    - **85:**
    - **15:**
      - Set country flag *"sth_cardassian_great_drought_started"*
      - Trigger event [STH_cardassian_flavour.31](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) after 30 days (random delay up to 60 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [The Great Drought](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) (`STH_cardassian_flavour.31`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md) <- **this event**
- depth 1: [The Great Drought](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) (`STH_cardassian_flavour.31`)
- depth 2: [`STH_fix.1001`](https://www.stnewhorizons.org/ai/events/STH_fix.1001.md)

## Flags set by this event

`sth_cardassian_great_drought_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

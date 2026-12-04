# STH_lonely_among_us.1

- **Type:** Event
- **ID:** `STH_lonely_among_us.1`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.1](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 130
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 20
- Is player-controlled
- Is at peace
- **None of these:**
  - Global flag *"lonely_among_us"* is set
  - Country flag *"lonely_among_us_lanched"* is set
- Controlled Systems: more than 2
- Is Borg Empire: **no**
- Is Undine Empire: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"antican_packs"* is set OR Country flag *"selay_clutches"* is set
    - Trigger event [STH_lonely_among_us.2](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.2.md) after 15 days (random delay up to 25 days)
  - **50:**
    - **Modifier:**
      - `factor = 0.2`
      - Country flag *"antican_packs"* is set OR Country flag *"selay_clutches"* is set
    - Set country flag *"lonely_among_us_lanched"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Unusual white nebula detected](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.2.md) (`STH_lonely_among_us.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_lonely_among_us.1`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_lonely_among_us.1`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.1.md) <- **this event**
- depth 1: [Unusual white nebula detected](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.2.md) (`STH_lonely_among_us.2`)

## Flags set by this event

`lonely_among_us_lanched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

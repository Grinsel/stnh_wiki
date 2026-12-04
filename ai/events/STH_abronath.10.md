# STH_abronath.10

- **Type:** Event
- **ID:** `STH_abronath.10`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.10](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_abronath_event.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
  - Set country flag *"ai_no_wars"* (3650 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Dormant Abronath
  - Remember this as target *"abronath_holder"*
  - Set country flag *"ai_no_wars"* (3650 days)
- **For every country:**
  - **Where:**
    - Country type is **Fail text**
    - **Not:** Has Relic: Dormant Abronath
  - Trigger event [STH_abronath.11](https://www.stnewhorizons.org/ai/events/STH_abronath.11.md)

## Triggers (1)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.11.md) (`STH_abronath.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_abronath.10`](https://www.stnewhorizons.org/ai/events/STH_abronath.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_abronath.10`](https://www.stnewhorizons.org/ai/events/STH_abronath.10.md) <- **this event**
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.11.md) (`STH_abronath.11`)

## Flags set by this event

`ai_no_wars`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

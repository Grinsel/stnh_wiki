# STH_andromeda.1270

- **Type:** Event
- **ID:** `STH_andromeda.1270`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1270](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1270)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Extradimensional**
- **None of the following:**
  - **For any country where:**
    - **All of:**
      - **Not:** Is the same as ROOT
      - Country type is **Extradimensional**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [observer.40](https://www.stnewhorizons.org/ai/events/observer.40.md)
- Set global flag *"andromeda_invasion_defeated"*
- End STH Andromeda: **yes**
- Trigger event [STH_andromeda.1271](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) after 4 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md)
- depth 1: [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`)
- depth 2: [The Future is safe](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md) (`STH_andromeda.9998`)
- depth 2: [`STH_andromeda.1270`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1270.md) <- **this event**
- depth 2: [Invasion Defeated](https://www.stnewhorizons.org/ai/events/observer.40.md) (`observer.40`)

## Flags set by this event

`andromeda_invasion_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

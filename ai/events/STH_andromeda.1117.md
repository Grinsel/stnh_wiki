# Second Portal Destroyed

- **Type:** Event
- **ID:** `STH_andromeda.1117`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1117](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Second Portal Destroyed (text key `STH_andromeda.1116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

The second dimensional portal that appeared in our galaxy has been destroyed! It can no longer be used by the Andromedans to reinforce their numbers.

We cannot rest easy, however, until every single portal has been destroyed. Only then will the connection between our galaxy and theirs be permanently severed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"extradimensional_second_portal_system"* is set
  - Remember this as target *"extradimensional_system"*
- Set global flag *"extradimensional_second_portal_destroyed"*
- Remove Point Of Interest: Extradimensional Invasion Poi.2

## Options (1)

1. We must not relent.

## Option 1 of 1: We must not relent.

Button text key: `STH_andromeda.1016.a`

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1115`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1115.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_andromeda.1115`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1115.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1115`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1115.md)
- depth 1: [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1116.md) (`STH_andromeda.1116`)
- depth 1: [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1117.md) (`STH_andromeda.1117`) <- **this event**

## Flags set by this event

`extradimensional_second_portal_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Andromedan Portal destroyed

- **Type:** Event
- **ID:** `STH_andromeda.1013`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1013](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Andromedan Portal destroyed (text key `STH_andromeda.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

The dimensional portal in the \[andromeda_origin_system.GetName\] system has been destroyed! This means that the Andromedan invaders can no longer receive reinforcements from their galaxy.

With the destruction of this portal, the end of these invasions is finally in sight. A profound sense of elation has settled over most of the galaxy. The \[portal_killer.GetName\] has won much admiration, since it was their ships that struck the final blow against the portal. The crews of those vessels will be celebrated as heroes for generations to come.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"andromeda_origin_system"* is set
  - Remember this as target *"extradimensional_system"*
- Remove Point Of Interest: Extradimensional Invasion Poi.1
- Set country flag *"extradimensionals_expunged"*

## Options (1)

1. A major victory for the Milky Way.

## Option 1 of 1: A major victory for the Milky Way.

Button text key: `STH_andromeda.1013.a`

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1012`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1012.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_andromeda.1012`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1012.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1012`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1012.md)
- depth 1: [Andromedan Portal destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1013.md) (`STH_andromeda.1013`) <- **this event**
- depth 1: [First Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1016.md) (`STH_andromeda.1016`)

## Flags set by this event

`extradimensionals_expunged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

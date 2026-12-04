# Third Portal Destroyed

- **Type:** Event
- **ID:** `STH_andromeda.1216`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1216](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Third Portal Destroyed (text key `STH_andromeda.1216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The third dimensional portal that appeared in the \[andromeda_origin_system.GetName\] system is no more. It will no longer be used by the Andromedans to bridge the gap between their galaxy and ours.

With the destruction of the last portal, the end of these invasions is finally in sight. A profound sense of elation has settled over most of the galaxy. The \[portal_killer.GetName\] has won much admiration, since it was their ships that struck the final blow against the portal. The crews of those vessels will be celebrated as heroes for generations to come.

**Condition** (this text is used if):

- Has communications with Target "portal killer"

## Description variant 2 of 2

The third dimensional portal that appeared in the \[andromeda_origin_system.GetName\] system is no more. It will no longer be used by the Andromedans to bridge the gap between their galaxy and ours.

With the destruction of the last portal, the end of these invasions is finally in sight. A profound sense of elation has settled over most of the galaxy.

**Condition** (this text is used if):

- **Not:** Has communications with Target "portal killer"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"extradimensional_third_portal_system"* is set
  - Remember this as target *"extradimensional_system"*
- Remove Point Of Interest: Extradimensional Invasion Poi.3
- Set country flag *"extradimensionals_expunged"*

## Options (1)

1. A major victory for the Milky Way.

## Option 1 of 1: A major victory for the Milky Way.

Button text key: `STH_andromeda.1013.a`

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1215`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1215.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_andromeda.1215`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1215.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1215`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1215.md)
- depth 1: [Third Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1216.md) (`STH_andromeda.1216`) <- **this event**
- depth 1: [Third Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1217.md) (`STH_andromeda.1217`)

## Flags set by this event

`extradimensionals_expunged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

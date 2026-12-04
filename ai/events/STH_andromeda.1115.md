# STH_andromeda.1115

- **Type:** Event
- **ID:** `STH_andromeda.1115`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1115](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Extradimensional**
- **FROMFROM:**
  - Ship size is **%N/C%**
  - Ship flag *"aberrant_portal"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"extradimensional_second_portal_destroyed"*
- Trigger event [observer.37](https://www.stnewhorizons.org/ai/events/observer.37.md)
- **Pick a random system:**
  - **Where:**
    - Star flag *"extradimensional_second_portal_system"* is set
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Extradimensional System Effect 2
    - Destroy Ambient Object: This
- **If the following is true:**
  - Global flag *"extradimensional_first_portal_destroyed"* is set
  - Global flag *"extradimensional_third_portal_destroyed"* is set
- **Then do:**
  - **For every country:**
    - **Where:**
      - Is a normal country
    - Trigger event [STH_andromeda.1116](https://www.stnewhorizons.org/ai/events/STH_andromeda.1116.md)
  - **FROM:**
    - Remember this as target *"portal_killer"*
  - **For every country:**
    - **Where:**
      - Is a normal country
      - Has communications with FROM
    - Apply opinion modifier *"opinion_destroyed_portal"* towards FROM
  - **For every country:**
    - **Where:**
      - Is a normal country
    - Apply modifier **"Extradimensionals Defeated"** for 360 days
- **Otherwise:**
  - **For every country:**
    - **Where:**
      - Is a normal country
    - Trigger event [STH_andromeda.1117](https://www.stnewhorizons.org/ai/events/STH_andromeda.1117.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Triggers (2)

Events this event fires:

- [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1116.md) (`STH_andromeda.1116`) - from the event's own effects (not a specific option)
- [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1117.md) (`STH_andromeda.1117`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_andromeda.1115`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1115.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1115`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1115.md) <- **this event**
- depth 1: [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1116.md) (`STH_andromeda.1116`)
- depth 1: [Second Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1117.md) (`STH_andromeda.1117`)

## Flags set by this event

`extradimensional_second_portal_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

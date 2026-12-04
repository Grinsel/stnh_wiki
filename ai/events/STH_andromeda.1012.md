# STH_andromeda.1012

- **Type:** Event
- **ID:** `STH_andromeda.1012`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1012](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1012)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"extradimensional_first_portal_destroyed"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"andromeda_origin_system"* is set
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Extradimensional System Effect 2
    - Destroy Ambient Object: This
- **If the following is true:**
  - **Any one of:**
    - **Not:** Global flag *"extradimensional_second_portal"* is set
    - Global flag *"extradimensional_second_portal_destroyed"* is set AND Global flag *"extradimensional_third_portal_destroyed"* is set
- **Then do:**
  - **FROM:**
    - Remember this as target *"portal_killer"*
  - Trigger event [observer.35](https://www.stnewhorizons.org/ai/events/observer.35.md)
  - **Every Playable Country:**
    - **If the following is true:**
      - Has communications with FROM
    - **Then do:**
      - Apply opinion modifier *"opinion_destroyed_portal"* towards FROM
    - Apply modifier **"Extradimensionals Defeated"** for 360 days
    - Trigger event [STH_andromeda.1013](https://www.stnewhorizons.org/ai/events/STH_andromeda.1013.md)
- **Otherwise, if:**
  - Global flag *"extradimensional_second_portal"* is set
  - **None of these:**
    - Global flag *"extradimensional_second_portal_destroyed"* is set
    - Global flag *"extradimensional_third_portal_destroyed"* is set
- **Then do:**
  - **Every Playable Country:**
    - Trigger event [STH_andromeda.1016](https://www.stnewhorizons.org/ai/events/STH_andromeda.1016.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Triggers (2)

Events this event fires:

- [Andromedan Portal destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1013.md) (`STH_andromeda.1013`) - from the event's own effects (not a specific option)
- [First Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1016.md) (`STH_andromeda.1016`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_andromeda.1012`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1012.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1012`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1012.md) <- **this event**
- depth 1: [Andromedan Portal destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1013.md) (`STH_andromeda.1013`)
- depth 1: [First Portal Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.1016.md) (`STH_andromeda.1016`)

## Flags set by this event

`extradimensional_first_portal_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

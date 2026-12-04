# Crisis Repealed

- **Type:** Event
- **ID:** `crisis.4110`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4110](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Crisis Repealed (text key `crisis.4110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description

The resolution designating the \[former_crisis.GetName\] as a "galactic crisis" has been repealed by the Galactic Senate. As a result, all ongoing military operations being conducted by Community members against the \[former_crisis.GetSpeciesNamePlural\] are to cease at once. For now, peace has returned to this corner of the galaxy.

## Options (1)

1. Will it last?

## Option 1 of 1: Will it last?

Button text key: `crisis.4110.a`

## Triggered By (1)

Events that fire this event:

- [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md)
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4110.md) (`crisis.4110`) <- **this event**
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4111.md) (`crisis.4111`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

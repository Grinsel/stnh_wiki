# Naval Activity in \[exercise_system.GetName\]

- **Type:** Event
- **ID:** `diplomatic.1006`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1006](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Naval Activity in \[exercise_system.GetName\] (text key `diplomatic.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

We have received intelligence reports of significant fleet movements within the \[From.Owner.GetName\]. They seem to be centered on the \[exercise_system.GetName\] system - suspiciously close to our border. What are the \[From.Owner.GetSpeciesNamePlural\] up to?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"diplomatic_1006_cooldown"* is set

## Options (1)

1. Continue monitoring the situation.

## Option 1 of 1: Continue monitoring the situation.

Button text key: `diplomatic.1006.a`

### Effects

- Set country flag *"diplomatic_1006_cooldown"* (60 days)

### Flags set

`diplomatic_1006_cooldown`

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1005`](https://www.stnewhorizons.org/ai/events/diplomatic.1005.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`diplomatic.1005`](https://www.stnewhorizons.org/ai/events/diplomatic.1005.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1005`](https://www.stnewhorizons.org/ai/events/diplomatic.1005.md)
- depth 1: [Naval Activity in \[exercise_system.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.1006.md) (`diplomatic.1006`) <- **this event**

## Flags set by this event

`diplomatic_1006_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

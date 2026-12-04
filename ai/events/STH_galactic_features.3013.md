# Rescue attempt failed

- **Type:** Event
- **ID:** `STH_galactic_features.3013`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3013](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Rescue attempt failed (text key `STH_galactic_features.3013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus` ([image](https://www.stnewhorizons.org/pictures/nexus_1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

As feared the transporter was unable to secure a strong enough lock on the transport vessels at this distance. Forcing the \[nexus_ship.GetName\] deeper into the Nexus. Leaving only limited options left to the crew to save the refugees and escape the Nexus.

## Options (1)

1. Head deeper in.

## Option 1 of 1: Head deeper in.

Button text key: `STH_galactic_features.3013.a`

### Effects

- Set country flag *"nexus_take_2"*
- Set country flag *"sth_generations_event_p2"*
- Trigger event [STH_galactic_features.3012](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) after 1 days

### Triggers events

- [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)

### Flags set

`nexus_take_2`, `sth_generations_event_p2`

## Triggered By (1)

Events that fire this event:

- [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`) - via option 2 "Use the Transporter."

## Triggers (1)

Events this event fires:

- [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`)
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`) <- **this event**
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

## Flags set by this event

`nexus_take_2`, `sth_generations_event_p2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

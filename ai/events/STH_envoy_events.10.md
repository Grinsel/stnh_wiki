# Envoy Escaped Death

- **Type:** Event
- **ID:** `STH_envoy_events.10`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.10](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** Envoy Escaped Death (text key `STH_envoy_events.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_envoy_flavour.txt`

## Description

Our assassins were not able to successfully complete their mission and assassinate their target envoy \[dead_envoy_walking.GetName\] who escaped with their lives and back to their security escorts. Our assassins were forced to withdraw to prevent being discovered, but at least our role in the attack has remained a secret. Unfortunately we will not be able to plan a repeat attack for some time.

## Options (1)

1. This is disappointing.

## Option 1 of 1: This is disappointing.

Button text key: `STH_envoy_events.10.a`

### Effects

- Gain Influence -10

## Triggered By (1)

Events that fire this event:

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`)
- depth 1: [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) (`STH_envoy_events.10`) <- **this event**
- depth 2: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) (`STH_envoy_events.7`)
- depth 2: [Envoy Assassination Complete](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) (`STH_envoy_events.8`)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) (`STH_envoy_events.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

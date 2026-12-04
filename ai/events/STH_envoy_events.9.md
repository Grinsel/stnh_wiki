# Envoy Escaped Death

- **Type:** Event
- **ID:** `STH_envoy_events.9`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.9](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** Envoy Escaped Death (text key `STH_envoy_events.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_envoy_flavour.txt`

## Description

\[Root.GetTitle\] \[Root.GetName\]! We must report an attempt on the life of one of our envoys, thankfully \[dead_envoy_walking.GetName\] was able to escape unharmed, but they were unable to provide any further details on who was behind the attack. Our security services have investigated but have also drawn a blank, we should remain on alert and review our counter-espionage policies if possible.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dead_envoy_walking"* is set
  - Remember this as target *"dead_envoy_walking"*

## Options (1)

1. This is concerning.

## Option 1 of 1: This is concerning.

Button text key: `STH_envoy_events.9.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`)
- depth 1: [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) (`STH_envoy_events.10`)
- depth 2: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) (`STH_envoy_events.7`)
- depth 2: [Envoy Assassination Complete](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) (`STH_envoy_events.8`)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) (`STH_envoy_events.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

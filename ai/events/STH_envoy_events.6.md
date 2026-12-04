# STH_envoy_events.6

- **Type:** Event
- **ID:** `STH_envoy_events.6`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.6](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_envoy_flavour.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `add = 20`
      - Has Counter Espionage 1: **yes**
    - **Modifier:**
      - `add = 30`
      - Has Counter Espionage 2: **yes**
    - **Modifier:**
      - `add = 40`
      - Has Counter Espionage 3: **yes**
    - **Modifier:**
      - `add = 45`
      - Has Counter Espionage Special: **yes**
    - Trigger event [STH_envoy_events.7](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) after 1 days
    - **Pick a random country:**
      - **Where:**
        - Country flag *"envoy_assassins"* is set
      - Trigger event [STH_envoy_events.8](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) after 2 days
  - **10:**
    - **Modifier:**
      - `add = 50`
      - Has Counter Espionage: **no**
    - Trigger event [STH_envoy_events.9](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) after 1 days
    - **Pick a random country:**
      - **Where:**
        - Country flag *"envoy_assassins"* is set
      - Trigger event [STH_envoy_events.10](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`) - via option 1 "Kill Envoy \[envoy_target_1.GetName\] from \[envoy_target_1.owner.GetName\].", option 2 "Kill Envoy \[envoy_target_2.GetName\] from \[envoy_target_2.owner.GetName\].", option 3 "Kill Envoy \[envoy_target_3.GetName\] from \[envoy_target_3.owner.GetName\].", option 4 "Kill Envoy \[envoy_target_4.GetName\] from \[envoy_target_4.owner.GetName\].", option 5 "Kill Envoy \[envoy_target_5.GetName\] from \[envoy_target_5.owner.GetName\]."

## Triggers (4)

Events this event fires:

- [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) (`STH_envoy_events.7`) - from the event's own effects (not a specific option)
- [Envoy Assassination Complete](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) (`STH_envoy_events.8`) - from the event's own effects (not a specific option)
- [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) (`STH_envoy_events.9`) - from the event's own effects (not a specific option)
- [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) (`STH_envoy_events.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.5.md) (`STH_envoy_events.5`)
- depth 1: [`STH_envoy_events.6`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.6.md) <- **this event**
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.10.md) (`STH_envoy_events.10`)
- depth 2: [Envoy Assassination](https://www.stnewhorizons.org/ai/events/STH_envoy_events.7.md) (`STH_envoy_events.7`)
- depth 2: [Envoy Assassination Complete](https://www.stnewhorizons.org/ai/events/STH_envoy_events.8.md) (`STH_envoy_events.8`)
- depth 2: [Envoy Escaped Death](https://www.stnewhorizons.org/ai/events/STH_envoy_events.9.md) (`STH_envoy_events.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

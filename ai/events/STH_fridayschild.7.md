# Failed to save the Child

- **Type:** Event
- **ID:** `STH_fridayschild.7`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.7](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Failed to save the Child (text key `STH_fridayschild.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

\[fridays_child_leader.GetName\] and the landing party desperately attempted to save Akaar's son, but despite their best efforts they were unable to keep the young child safe.

Furious at the loss of his heir, Akaar and his followers turn on \[fridays_child_leader.GetName\] who are barely able to escape back to the ship with just a skant amount of Topaline.

It is likely that \[fridays_child_rival.GetName\] will benefit from our failure.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Capella
  - Remember this as target *"planet_capella"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Remember this as target *"fridays_child_rival"*

## Options (1)

1. This is a disastor.

## Option 1 of 1: This is a disastor.

Button text key: `STH_fridayschild.7.a`

### Effects

- Gain Topaline +50, Influence +20
- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Medium Plus Fixed Topaline Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`) <- **this event**
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

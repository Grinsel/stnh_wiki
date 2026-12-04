# Saved the Child

- **Type:** Event
- **ID:** `STH_fridayschild.6`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.6](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Saved the Child (text key `STH_fridayschild.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

\[fridays_child_leader.GetName\] and the landing party were successfully able to save Akaar's son despite the best efforts of the party from \[fridays_child_rival.GetName\].

Thankfully Akaar and his followers were able to fend off the attack from his rival. Grateful for our help Akaar pledges us a substantial amount of Topaline and bids us farewell.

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

1. Take the Topaline.

## Option 1 of 1: Take the Topaline.

Button text key: `STH_fridayschild.6.a`

### Effects

- Large Fixed Topaline Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"fridays_child_leader"* is set
  - +50 Add Experience
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - Trigger event [STH_hero_leader.35](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) after 900 days

### Triggers events

- [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)

## Triggered By (1)

Events that fire this event:

- [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`) - from option 1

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
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`) <- **this event**
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

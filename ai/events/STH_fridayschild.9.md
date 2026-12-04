# Friday's Child Lost the Topaline

- **Type:** Event
- **ID:** `STH_fridayschild.9`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.9](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Friday's Child Lost the Topaline (text key `STH_fridayschild.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

Bad news in from \[planet_capella.GetName\] it looks like our delegation led by \[fridays_child_leader.GetName\] were unable to please the notoriously aggressive Capellans and secure a notable quantity of Topaline to bring back to \[Root.GetName\]. The party from \[fridays_child_rival.GetName\] appears to have pleased the Capellans more and been granted the resource.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Capella
  - Remember this as target *"planet_capella"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Remember this as target *"fridays_child_rival"*
- **The leader:**
  - Remember this as target *"fridays_child_leader"*
  - Set leader flag *"fridays_child_leader"*

## Options (1)

1. Disappointing.

## Option 1 of 1: Disappointing.

Button text key: `STH_fridayschild.9.a`

### Effects

- **The owner:**
  - Gain Unity -10
- **The leader:**
  - -100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Large Fixed Topaline Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`) - via option 2 "Secure the Topaline."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`) <- **this event**
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Flags set by this event

`fridays_child_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

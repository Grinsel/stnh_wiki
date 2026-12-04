# Friday's Child The Coup

- **Type:** Event
- **ID:** `STH_fridayschild.4`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.4](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Friday's Child The Coup (text key `STH_fridayschild.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

Fuelled on by the delegation from \[fridays_child_rival.GetName\] it appears a rival tribes leader has chosen this moment to attempt to take over the tribe. This new leader is much less inclined to assist us with our request.

As the fighting breaks out the Tribe leader Akaar requests that we keep his young son and heir safe from the battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Remember this as target *"fridays_child_rival"*
- **The leader:**
  - Remember this as target *"fridays_child_leader"*
- **If the following is true:**
  - **The leader:**
    - **Any one of:**
      - Is Hero: **yes**
      - Has Total Skill: at least 4
- **Then do:**
  - **The owner:**
    - Set country flag *"fridays_child_1"*

## Options (2)

1. Attempt to help the child.
2. This is not our fight.

## Option 1 of 2: Attempt to help the child.

Button text key: `STH_fridayschild.4.a`

### Effects

- **The owner:**
  - Gain Unity -25, Influence -25
  - Trigger event [STH_fridayschild.5](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md) after 3 days

### Triggers events

- [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)

## Option 2 of 2: This is not our fight.

Button text key: `STH_fridayschild.4.b`

### Effects

- **The owner:**
  - Gain Unity +25, Topaline +20

## Triggered By (1)

Events that fire this event:

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`) - via option 2 "Secure the Topaline."

## Triggers (1)

Events this event fires:

- [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`) <- **this event**
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Flags set by this event

`fridays_child_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

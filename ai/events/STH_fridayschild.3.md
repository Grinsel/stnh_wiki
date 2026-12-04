# Friday's Child

- **Type:** Event
- **ID:** `STH_fridayschild.3`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.3](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Friday's Child (text key `STH_fridayschild.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

Disaster! As feared the volatile Capellan's took offence to something that \[fridays_child_leader.GetName\] must have done or said. Without warning one of the tribes people throw a deadly weapon called a Kleegat, striking \[fridays_child_leader.GetName\] in the neck, killing \[fridays_child_leader.GetHerHim\] instantly.

This mission is now a total loss and we should withdrawn from the planet before any more harm can be done.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fridays_child_rival"* is set
  - Remember this as target *"fridays_child_rival"*
- **The leader:**
  - Remember this as target *"fridays_child_leader"*
  - Set leader flag *"fridays_child_leader"*

## Options (2)

1. Withdraw.
2. Fire a torpedo at the planet.

## Option 1 of 2: Withdraw.

Button text key: `STH_fridayschild.3.a`

### Effects

- **The leader:**
  - **Kill leader:**
    - Show Notification: **yes**

## Option 2 of 2: Fire a torpedo at the planet.

Button text key: `STH_fridayschild.3.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any one of:**
    - Has **Militarist** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Fanatic Militarist** ethic
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophobe** ethic

### Effects

- **The leader:**
  - **Kill leader:**
    - Show Notification: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Capella
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**

## Triggered By (1)

Events that fire this event:

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`) - via option 2 "Secure the Topaline."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`) <- **this event**
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Flags set by this event

`fridays_child_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

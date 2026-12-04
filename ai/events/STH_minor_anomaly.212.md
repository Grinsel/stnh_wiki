# Graviton Crystal

- **Type:** Event
- **ID:** `STH_minor_anomaly.212`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.212](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.212)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Graviton Crystal (text key `STH_minor_anomaly.212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qlessAlien` ([image](https://www.stnewhorizons.org/pictures/qlessAlien.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The rematerialisation of the promethean quartz crystal in space was accompanied by a flash of visible light.

From this emerged a spaceborne alien, glowing bright from the light of decaying gravitons shed from its skin.

Analysis confirmed that what was thought to be promethean quartz was in fact an alien egg of sorts. The power grid disruptions were theorised to be the result of the embryo drawing nourishment from its surrounding until it had matured enough to hatch.

Transporting the egg into space seems to have triggered the creature's hatching, saving the planet from substantial ongoing damage.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_minor_anomaly.212.a`

### Effects

- **The leader:**
  - +400 Add Experience
  - **Randomly choose one of:**
    - **50:**
      - Gain trait: **Expertise: Field Manipulation**
    - **50:**
      - Gain trait: **Expertise: Biology**
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
- ***Behind the scenes:***
  - **FROM:**
    - Remove planet flag *"spaceborn_alien_egg_museum"*
    - Remove planet flag *"spaceborn_alien_egg_research"*
    - Remove planet flag *"spaceborn_alien_egg_bought"*
  - Clear Global Event Target: Spaceborn Alien Nest
  - Clear Global Event Target: Spaceborn Alien Nest System
  - Clear Global Event Target: Alien Eggs Ship
  - Clear Global Event Target: Alien Eggs Scientist
  - Clear Global Event Target: Alien Eggs Planet

## Triggered By (1)

Events that fire this event:

- [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`) - via option 2 "Beam the crystal into deep space."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) (`STH_minor_anomaly.211`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) (`STH_minor_anomaly.212`) <- **this event**
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) (`STH_minor_anomaly.213`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

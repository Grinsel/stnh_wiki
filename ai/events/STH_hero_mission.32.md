# Lost Contact with Colony

- **Type:** Event
- **ID:** `STH_hero_mission.32`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.32](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Lost Contact with Colony (text key `STH_hero_mission.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `event_target:nooniensoong_planet_selected`
- **Picture:** `sth_GFX_evt_crystalline_entity` ([image](https://www.stnewhorizons.org/pictures/crystalline_entity.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Our colony world of \[nooniensoong_planet_selected.GetName\] has gone dark, but the last comms from them was concerning, with reports of a mysterious object in the sky attacking the colony and laying waste to the people on the planet.

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - Leader flag *"nooniensoong"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Nooniensoong Planet Selected
  - The leader exists
  - **The leader:**
    - Leader flag *"nooniensoong"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nooniensoong"* is set
  - Remember this as target *"nooniensoong"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Nooniensoong Planet Selected
  - Remember this globally as target *"nooniensoong_planet_selected"*
  - +90 Add Planet Devastation
  - **Every Owned Pop Group:**
    - **Randomly choose one of:**
      - **80:**
        - Kill Single Pop: **yes**
      - **20:**
  - Create Crystal Country: **yes**
  - **Target "crystal country":**
    - Set country flag *"omicron_theta_entity"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - **Create a new fleet:**
      - Name: Crystalline Entity
      - **Effect:**
        - Transfer ownership to: Target "crystal country"
        - Set fleet flag *"omicron_theta_entity"*
        - **Create a new ship:**
          - Name: NAME Crystal Nidus
          - Design: NAME Crystal Nidus
        - **Set Location:**
          - **Target:** event_target:nooniensoong_planet_selected
          - +40 Distance
          - +0 Angle

## Options (2)

1. Investigate Colony.
2. Soong brought this on himself.

## Option 1 of 2: Investigate Colony.

Button text key: `STH_hero_mission.32.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nooniensoong"* is set
  - Exile leader as: nooniensoong
- **Enable special project:**
  - Name: Investigate Dr Soong's Work
  - Location: Event Target:Nooniensoong Planet Selected

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if Is Evil Earth Empire:
- **More likely (x1000)** if Canon Mode Activated:

## Option 2 of 2: Soong brought this on himself.

Button text key: `STH_hero_mission.32.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nooniensoong"* is set
  - Exile leader as: nooniensoong

## Triggered By (1)

Events that fire this event:

- [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.31.md) (`STH_hero_mission.31`) - via option 1 "Focus on incorporating Emotions.", option 2 "Focus on imbuing with wonder for humanity.", option 3 "Focus on creating a basic model."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.31.md) (`STH_hero_mission.31`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.31.md) (`STH_hero_mission.31`)
- depth 1: [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`) <- **this event**

## Flags set by this event

`omicron_theta_entity`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

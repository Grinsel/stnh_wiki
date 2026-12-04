# Android Research

- **Type:** Event
- **ID:** `STH_hero_mission.30`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.30](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Android Research (text key `STH_hero_mission.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Greetings, I have spent the last few years working on something that will be of great use to the \[Root.GetName\] and I am on the cusp of a breakthrough in robotics and positronic life, but I can no longer work within the confines of our research institutes. I need the seclusion of a planet without the bother of others trying to interfere or mess with my research... What do you say eh? But if note if I am reassigned then all my work will be in vain.

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - Leader flag *"nooniensoong"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"the_android_trigger_01"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nooniensoong"* is set
  - Remember this globally as target *"nooniensoong"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Omicron Theta Planet
  - Remember this as target *"omicron_theta_planet"*
- **Pick a random owned planet:**
  - **Where:**
    - Has building **Materials Prototype Lab**
    - **Not:** Is the same as Target "omicron theta planet"
  - Remember this as target *"nooniensoong_planet_01"*
- **Pick a random owned planet:**
  - **Where:**
    - Has building **Materials Prototype Lab**
    - **None of these:**
      - Is the same as Target "omicron theta planet"
      - Is the same as Target "nooniensoong planet 01"
  - Remember this as target *"nooniensoong_planet_02"*
- **Pick a random owned planet:**
  - **Where:**
    - Has building **Materials Prototype Lab**
    - **None of these:**
      - Is the same as Target "omicron theta planet"
      - Is the same as Target "nooniensoong planet 01"
      - Is the same as Target "nooniensoong planet 02"
  - Remember this as target *"nooniensoong_planet_03"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - **None of these:**
      - Is the same as Target "omicron theta planet"
      - Is the same as Target "nooniensoong planet 01"
      - Is the same as Target "nooniensoong planet 02"
  - Remember this as target *"nooniensoong_planet_other"*

## Options (6)

1. Use \[event_target:omicron_theta_planet.GetName\].
2. Use \[event_target:nooniensoong_planet_01.GetName\].
3. Use \[event_target:nooniensoong_planet_02.GetName\].
4. Use \[event_target:nooniensoong_planet_03.GetName\].
5. Use \[event_target:nooniensoong_planet_other.GetName\].
6. Request denied.

## Option 1 of 6: Use \[event_target:omicron_theta_planet.GetName\].

Button text key: `STH_hero_mission.30.a`

### Shows if

The option is only shown if:

- Target "omicron theta planet" exists

### Effects

- **Target "omicron theta planet":**
  - Set Carrier Flag: Nooniensoong Planet Selected
  - Assign leader: Target "nooniensoong"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

## Option 2 of 6: Use \[event_target:nooniensoong_planet_01.GetName\].

Button text key: `STH_hero_mission.30.b`

### Shows if

The option is only shown if:

- Target "nooniensoong planet 01" exists

### Effects

- **Target "nooniensoong planet 01":**
  - Set Carrier Flag: Nooniensoong Planet Selected
  - Assign leader: Target "nooniensoong"

## Option 3 of 6: Use \[event_target:nooniensoong_planet_02.GetName\].

Button text key: `STH_hero_mission.30.c`

### Shows if

The option is only shown if:

- Target "nooniensoong planet 02" exists

### Effects

- **Target "nooniensoong planet 02":**
  - Set Carrier Flag: Nooniensoong Planet Selected
  - Assign leader: Target "nooniensoong"

## Option 4 of 6: Use \[event_target:nooniensoong_planet_03.GetName\].

Button text key: `STH_hero_mission.30.d`

### Shows if

The option is only shown if:

- Target "nooniensoong planet 03" exists

### Effects

- **Target "omicron theta nooniensoong planet 01planet":**
  - Set Carrier Flag: Nooniensoong Planet Selected
  - Assign leader: Target "nooniensoong"

## Option 5 of 6: Use \[event_target:nooniensoong_planet_other.GetName\].

Button text key: `STH_hero_mission.30.e`

### Shows if

The option is only shown if:

- Target "nooniensoong planet other" exists

### Effects

- **Target "nooniensoong planet other":**
  - Set Carrier Flag: Nooniensoong Planet Selected
  - Assign leader: Target "nooniensoong"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 6 of 6: Request denied.

Button text key: `STH_hero_mission.30.f`

## Triggered By (2)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)
- [`STH_hero_leader_tng.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.30.md) (`STH_hero_mission.30`) <- **this event**

## Flags set by this event

`the_android_trigger_01`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

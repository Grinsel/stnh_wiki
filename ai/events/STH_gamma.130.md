# Unusual Asteroid Detected

- **Type:** Event
- **ID:** `STH_gamma.130`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.130](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.130)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Unusual Asteroid Detected (text key `STH_gamma.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_mine"* (30 days)
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_facility"* (30 days)
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_colony_good"* (30 days)
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_colony_bad"* (30 days)
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_angry"* (30 days)
  - **25:**
    - **The owner:**
      - Set country flag *"asteroid_abandoned_smugglers"* (30 days)
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (7)

1. Gather the resources.
2. Investigate the facility.
3. Accept the invitation.
4. Accept the invitation.
5. We will leave you alone.
6. Red Alert.
7. Ignore and continue the mission.

## Option 1 of 7: Gather the resources.

Button text key: `STH_gamma.130.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_mine"* is set

### Effects

- **The leader:**
  - +150 Add Experience
- **The owner:**
  - **Randomly choose one of:**
    - **20:**
      - Large Fixed Deuterium Reward: **yes**
    - **20:**
      - Small Plus Fixed Alloys Reward: **yes**
    - **20:**
      - Medium Fixed Topaline Reward: **yes**
    - **20:**
      - Large Fixed Duranium Reward: **yes**
    - **20:**
      - Large Fixed Dilithium Reward: **yes**
    - **20:**
      - Medium Fixed Deuterium Reward: **yes**
    - **20:**
      - Tiny Plus Fixed Alloys Reward: **yes**
    - **20:**
      - Small Fixed Topaline Reward: **yes**
    - **20:**
      - Medium Fixed Duranium Reward: **yes**
    - **20:**
      - Medium Fixed Dilithium Reward: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**

## Option 2 of 7: Investigate the facility.

Button text key: `STH_gamma.130.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_facility"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_gamma.131](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) after 3 days
    - **20:**
      - Trigger event [STH_gamma.132](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) after 3 days

### Triggers events

- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) (`STH_gamma.131`)
- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) (`STH_gamma.132`)

## Option 3 of 7: Accept the invitation.

Button text key: `STH_gamma.130.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_colony_good"* is set

### Effects

- **The leader:**
  - +150 Add Experience
- Trigger event [STH_gamma.133](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) after 3 days

### Triggers events

- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) (`STH_gamma.133`)

## Option 4 of 7: Accept the invitation.

Button text key: `STH_gamma.130.d`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_colony_bad"* is set

### Effects

- **The leader:**
  - +400 Add Experience
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_gamma.134](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) after 3 days
    - **20:**
      - Trigger event [STH_gamma.132](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) after 3 days

### Triggers events

- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) (`STH_gamma.132`)
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`)

## Option 5 of 7: We will leave you alone.

Button text key: `STH_gamma.130.e`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_angry"* is set

### Effects

- **The leader:**
  - +50 Add Experience
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_gamma.134](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) after 3 days
    - **30:**
      - Trigger event [STH_gamma.135](https://www.stnewhorizons.org/ai/events/STH_gamma.135.md) after 3 days

### Triggers events

- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`)
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.135.md) (`STH_gamma.135`)

## Option 6 of 7: Red Alert.

Button text key: `STH_gamma.130.f`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"asteroid_abandoned_smugglers"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 2`
        - **The fleet:**
          - Num Ships: at least 4
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_gamma.136](https://www.stnewhorizons.org/ai/events/STH_gamma.136.md) after 3 days
    - **30:**
      - Trigger event [STH_gamma.137](https://www.stnewhorizons.org/ai/events/STH_gamma.137.md) after 3 days

### Triggers events

- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.136.md) (`STH_gamma.136`)
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.137.md) (`STH_gamma.137`)

## Option 7 of 7: Ignore and continue the mission.

Button text key: `STH_gamma.130.g`

### Effects

- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (9)

Events that fire this event:

- [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md) - via its own effects (not a specific option)
- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - via its own effects (not a specific option)
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - via its own effects (not a specific option)
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (8)

Events this event fires:

- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) (`STH_gamma.131`) - from option 2
- [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) (`STH_gamma.132`) - from option 2, option 4
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) (`STH_gamma.133`) - from option 3
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`) - from option 4, option 5
- [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.135.md) (`STH_gamma.135`) - from option 5
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.136.md) (`STH_gamma.136`) - from option 6
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.137.md) (`STH_gamma.137`) - from option 6
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 7

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) <- **this event**

## Flags set by this event

`asteroid_abandoned_angry`, `asteroid_abandoned_colony_bad`, `asteroid_abandoned_colony_good`, `asteroid_abandoned_facility`, `asteroid_abandoned_mine`, `asteroid_abandoned_smugglers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

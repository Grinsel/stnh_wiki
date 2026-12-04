# Freedom for the Tosk

- **Type:** Event
- **ID:** `STH_gamma.235`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.235](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.235)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Freedom for the Tosk (text key `STH_gamma.235.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Once clear of danger the Tosk representative Eav'oq approaches \[gamma_ship_name.GetName\] formally asking for asylum for his people within the borders of \[Root.GetName\]. Once a suitable planet has been found the small community of Tosk will relocate and look to become productive members of \[Root.GetName\] society.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **If the following is true:**
  - **Not:** Target "toskSpecies" exists
- **Then do:**
  - **Create a new species:**
    - Name: Tosk
    - Class: Humanoid
    - Portrait: Tosk
    - Namelist: MAM2
    - **Traits:**
      - Trait: Serviles
      - Trait: Strong
      - Ideal Planet Class: Class M-H (Torrid)
  - **Last Created Species:**
    - Remember this globally as target *"toskSpecies"*
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Free housing: more than 0
      - **Habitability:**
        - Who: Event Target:ToskSpecies
        - Value: more than 0.3
      - Is not the capital
    - Remember this as target *"settlePlanet_tosk"*

## Options (3)

1. Allow them to settle on our capital.
2. Allow them to settle on \[settlePlanet_tosk.GetName\].
3. They are not welcome within our borders.

## Option 1 of 3: Allow them to settle on our capital.

Button text key: `STH_gamma.235.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **The owner:**
  - **The capital planet:**
    - **If the following is true:**
      - Free housing: more than 0
    - **Then do:**
      - **Create Pop Group:**
        - Species: Event Target:ToskSpecies
    - **Otherwise:**
      - **Random Owned Pop Group:**
        - Kill Single Pop: **yes**
      - **Create Pop Group:**
        - Species: Event Target:ToskSpecies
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

## Option 2 of 3: Allow them to settle on \[settlePlanet_tosk.GetName\].

Button text key: `STH_gamma.235.b`

### Shows if

The option is only shown if:

- Target "settlePlanet tosk" exists

### Effects

- **The leader:**
  - +50 Add Experience
- **Target "settlePlanet tosk":**
  - **Create Pop Group:**
    - Species: Event Target:ToskSpecies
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

## Option 3 of 3: They are not welcome within our borders.

Button text key: `STH_gamma.235.c`

### Effects

- **The leader:**
  - +50 Add Experience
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

## Triggered By (1)

Events that fire this event:

- [Ship defence complete](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) (`STH_gamma.233`) - via option 1 "Well done."

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1, option 3

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

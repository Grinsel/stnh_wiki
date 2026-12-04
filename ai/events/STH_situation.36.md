# Incoming Transmission

- **Type:** Event
- **ID:** `STH_situation.36`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.36](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.36)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Incoming Transmission (text key `STH_situation.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Greetings, I am \[unhappy_member_world.GetRulerName\] the representative of \[unhappy_member_world.GetName\]. Our citizens are urging us to seek further support from the Federation Council to take action on rising situations within the Gamma Quadrant. We have taken a number of reports of our ships being stopped, seized, or going missing whilst traveling beyond the Wormhole.

We were promised protection from Starfleet and we expect this to be delivered.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Situation Dominion War Dispute

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Subject:**
    - **Where:**
      - **None of these:**
        - Country type is **Agency**
        - Country type is **Shipyard**
        - Country type is **Science Ship**
        - Country type is **Naval Museum**
    - Set country flag *"dominion_war_situation_mw"*
    - Remember this as target *"unhappy_member_world"*
    - **Pick a random owned leader:**
      - **Where:**
        - Is the ruler
      - Remember this as target *"unhappy_member_world_ruler"*

## Options (3)

1. Promise Support.
2. Reject Support.
3. Send a Ship.

## Option 1 of 3: Promise Support.

Button text key: `STH_situation.36.a`

### Effects

- +25 Add Situation Progress
- **The owner:**
  - Large Fixed Unity Reward: **yes**
  - **Target "unhappy member world":**
    - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
    - **Random Subject:**
      - **Where:**
        - Country flag *"dominion_war_situation_mw"* is set
      - Remove country flag *"dominion_war_situation_mw"*

## Option 2 of 3: Reject Support.

Button text key: `STH_situation.36.b`

### Effects

- -25 Add Situation Progress
- **The owner:**
  - Medium Fixed Unity Cost: **yes**
  - **Target "unhappy member world":**
    - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
    - **Add Trust:**
      - `amount = -75`
      - Who: Event Target:United Federation Of Planets
    - **Random Subject:**
      - **Where:**
        - Country flag *"dominion_war_situation_mw"* is set
      - Remove country flag *"dominion_war_situation_mw"*

## Option 3 of 3: Send a Ship.

Button text key: `STH_situation.36.c`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Enable special project:**
    - Name: Discuss Concerns
    - Location: Event Target:Unhappy Member World.Capital Scope

## Flags set by this event

`dominion_war_situation_mw`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

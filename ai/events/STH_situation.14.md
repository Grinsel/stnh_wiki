# \[unhappy_member_world.GetName\] Unhappy!

- **Type:** Event
- **ID:** `STH_situation.14`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.14](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.14)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** \[unhappy_member_world.GetName\] Unhappy! (text key `STH_situation.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Greetings President, I must formally lodge a protest against the ongoing situation with the Cardassians, they take far too many liberties against us, and their forces mass too close to our borders threatening not only the Federation borders but the security of our own world, which you have promised to protect.

We urge more decisive action and that you take our words seriously.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Subject:**
    - **Where:**
      - **None of these:**
        - Country type is **Agency**
        - Country type is **Shipyard**
        - Country type is **Science Ship**
    - Remember this as target *"unhappy_member_world"*

## Options (2)

1. Support the Concerns.
2. Reject the Concerns.

## Option 1 of 2: Support the Concerns.

Button text key: `STH_situation.14.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - Large Fixed Unity Reward: **yes**
  - **Target "unhappy member world":**
    - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"

## Option 2 of 2: Reject the Concerns.

Button text key: `STH_situation.14.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - Medium Fixed Unity Cost: **yes**
  - **Target "unhappy member world":**
    - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

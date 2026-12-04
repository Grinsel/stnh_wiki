# Concerns from Leading Official

- **Type:** Event
- **ID:** `STH_situation.38`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.38](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.38)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Concerns from Leading Official (text key `STH_situation.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

My name is \[insult_leader.GetName\] and I have served the Federations for many years and never have I seen a more looming threat than that from the Dominion and their leaders the Founders! They pose a significant risk to our internal security and I worry that we are far from prepared to handle an infiltration from a Changeling and I fear the damage they could cause! We must look at increasing our security measures.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is not the ruler
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 100`
        - Has **Militarist** ethic
    - Remember this as target *"insult_leader"*
    - **Set Timed Leader Flag:**
      - Flag: Insult Leader
      - `days = 10`

## Options (2)

1. Support \[insult_leader.GetName\].
2. Reject the Concerns.

## Option 1 of 2: Support \[insult_leader.GetName\].

Button text key: `STH_situation.15.a`

### Effects

- +15 Add Situation Progress
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"insult_leader"* is set
    - +150 Add Experience
  - **Set Policy:**
    - Policy: Internal Security Policy
    - Option: Heavy surveillance

## Option 2 of 2: Reject the Concerns.

Button text key: `STH_situation.15.b`

### Effects

- -15 Add Situation Progress
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"insult_leader"* is set
    - -150 Add Experience
    - **Randomly choose one of:**
      - **80:**
      - **20:**
        - Gain trait: **Stressed**

## Flags set by this event

`insult_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

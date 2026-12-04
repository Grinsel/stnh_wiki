# STH_onaction.250

- **Type:** Event
- **ID:** `STH_onaction.250`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.250](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Does not have a drone authority
- Has Synthetic Drone Authority: **no**
- Is not an Assimilator
- **The source:**
  - Leader Class: Scientist
  - Is Expert Leader: **yes**
  - Is Hero: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **80:**
  - **20:**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Materials**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Materials**
        - Lose trait: **Expertise: Materials**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Propulsion**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Propulsion**
        - Lose trait: **Expertise: Propulsion**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Voidcraft**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: The Unknown**
        - Lose trait: **Expertise: Voidcraft**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Industry**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Industry**
        - Lose trait: **Expertise: Industry**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Field Manipulation**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Field Manipulation**
        - Lose trait: **Expertise: Field Manipulation**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Particles**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Particles**
        - Lose trait: **Expertise: Particles**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Computing**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Computing and Synthetics**
        - Lose trait: **Expertise: Computing**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: New Worlds**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: New Worlds**
        - Lose trait: **Expertise: New Worlds**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Statecraft**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Statecraft**
        - Lose trait: **Expertise: Statecraft**
    - **If the following is true:**
      - **FROM:**
        - Has trait **Expertise: Biology**
    - **Then do:**
      - **FROM:**
        - Gain trait: **Genius: Biology**
        - Lose trait: **Expertise: Biology**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

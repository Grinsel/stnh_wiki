# leader.110

- **Type:** Event
- **ID:** `leader.110`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.110](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `leader_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has valid civic: **Aristocratic Elite**
- **Then do:**
  - **For every owned leader:**
    - **Randomly choose one of:**
      - **80:**
      - **20:**
        - Gain trait: **Random Common**
        - Gain trait: **Random Negative**
        - Change Background Job: Noble
- **If the following is true:**
  - Requires Ancient Relics DLC
  - Has origin **Remnants**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Leader Class: Scientist
      - Is Councilor Type: Head of Research OR Is Councilor Type: Cognitive Node
    - Gain trait: **Expertise: Archaeostudies**
- **If the following is true:**
  - Has valid civic: **Technocracy**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Leader Class: Scientist
    - Add Random Expertise Trait Effect: **yes**
- **If the following is true:**
  - Has valid civic: **Crusader Spirit**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Gain trait: **Crusader**
- **If the following is true:**
  - Has civic **Letters of Marque**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Gain trait: **Crusader**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# leader.100

- **Type:** Event
- **ID:** `leader.100`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.100](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `leader_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"spawning_renowned_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has adopted tradition **Champions of the Empire**
- **Then do:**
  - **The source:**
    - Gain trait: **Random Common**
- **If the following is true:**
  - Has valid civic: **Aristocratic Elite**
- **Then do:**
  - **The source:**
    - **Randomly choose one of:**
      - **80:**
      - **20:**
        - Gain trait: **Random Common**
        - Gain trait: **Random Negative**
        - Change Background Job: Noble
- **If the following is true:**
  - Has valid civic: **Technocracy**
  - **The source:**
    - Leader Class: Scientist
- **Then do:**
  - **The source:**
    - Add Random Expertise Trait Effect: **yes**
- **If the following is true:**
  - Has valid civic: **Crusader Spirit**
  - **The source:**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **The source:**
    - Gain trait: **Crusader**
- **If the following is true:**
  - Has civic **Letters of Marque**
  - **The source:**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **The source:**
    - Gain trait: **Crusader**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

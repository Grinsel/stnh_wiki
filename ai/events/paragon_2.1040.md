# paragon_2.1040

- **Type:** Event
- **ID:** `paragon_2.1040`
- **Listed in:** [Events > paragon_2](https://www.stnewhorizons.org/ai/events/groups/paragon-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1040](https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon_2` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - **If the following is true:**
    - **Any Ground Combat Defender:**
      - Is the same as ROOT -> FROM
  - **Then do:**
    - **Random Ground Combat Attacker:**
      - **Where:**
        - The leader exists
        - **The leader:**
          - Has trait **Crusader** OR Has trait **Crusader II** OR Has trait **Crusader 3**
      - **The leader:**
        - Remember this as target *"attacking_general"*
- **If the following is true:**
  - Target "attacking general" exists
- **Then do:**
  - **FROMFROM:**
    - **If the following is true:**
      - **Target "attacking general":**
        - Has trait **Crusader**
    - **Then do:**
      - Small Fixed Unity Reward: **yes**
    - **Otherwise:**
      - Small Fixed Unity Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_army_killed_in_combat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

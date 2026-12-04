# STH_components.1500

- **Type:** Event
- **ID:** `STH_components.1500`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.1500](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.1500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Uses Cloaks: OR Has researched **Heavy Escort Blueprints**
    - **The source's source:**
      - **Any one of:**
        - Is Cloaked: **yes**
        - **For any owned ship where:**
          - Has Cloak: OR Has active modifier **Defiant**
  - **All of:**
    - **FROM:**
      - Uses Cloaks: OR Has researched **Heavy Escort Blueprints**
    - **FromFromFrom:**
      - **Any one of:**
        - Is Cloaked: **yes**
        - **For any owned ship where:**
          - Has Cloak: OR Has active modifier **Defiant**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **If the following is true:**
    - Is Cloaked: **yes**
  - **Then do:**
    - Set Cloaking Active: **no**
  - **Every Owned Ship:**
    - **Where:**
      - Has Cloak: OR Has active modifier **Defiant**
      - Has Cloak Modifier: **no**
    - Add Cloak Bonus: **yes**
    - **If the following is true:**
      - The owner exists
      - **The owner:**
        - Has Active Tradition: From the shadows we strike
      - The leader exists
      - **The leader:**
        - Has trait **Zhat Vash Operative** OR Has trait **Tal Shiar Operative**
    - **Then do:**
      - Add Talshiar Cloak Bonus: **yes**
- **FromFromFrom:**
  - **If the following is true:**
    - Is Cloaked: **yes**
  - **Then do:**
    - Set Cloaking Active: **no**
  - **Every Owned Ship:**
    - **Where:**
      - Has Cloak: OR Has active modifier **Defiant**
      - Has Cloak Modifier: **no**
    - Add Cloak Bonus: **yes**
    - **If the following is true:**
      - The owner exists
      - **The owner:**
        - Has Active Tradition: From the shadows we strike
      - The leader exists
      - **The leader:**
        - Has trait **Zhat Vash Operative** OR Has trait **Tal Shiar Operative**
    - **Then do:**
      - Add Talshiar Cloak Bonus: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

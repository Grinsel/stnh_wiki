# STH_components.1501

- **Type:** Event
- **ID:** `STH_components.1501`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.1501](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.1501)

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

- Has researched **Heavy Escort Blueprints**
- **The source's source:**
  - **For any owned ship where:**
    - Ship flag *"legend_defiant"* is set
    - Has active modifier **Defiant**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Ship:**
  - **Where:**
    - The fleet exists
    - **The fleet:**
      - Is the same as The root scope -> The source's source
    - Has active modifier **Defiant**
  - Add Defiant Cloak Bonus: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

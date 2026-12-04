# nomads.94

- **Type:** Event
- **ID:** `nomads.94`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.94](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.94)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Is Nomadic: **yes**
  - **The source:**
    - Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned fleet:**
  - **Where:**
    - Is Arkship Fleet: **yes**
  - **Every Owned Ship:**
    - **Where:**
      - Is Arkship Ship: **yes**
      - Is Disabled: **yes**
    - +1000 Repair Amount
    - Set Disabled: **no**
    - Remove ship flag *"disabled_by_default_empire_event"*
- **For every owned fleet:**
  - **Where:**
    - **For any owned ship where:**
      - Is Waystation Ship: **yes**
      - Is Disabled: **yes**
  - **Every Owned Ship:**
    - **Where:**
      - Is Waystation Ship: **yes**
      - Is Disabled: **yes**
    - +1000 Repair Amount
    - Set Disabled: **no**
- **The source:**
  - **For every owned fleet:**
    - **Where:**
      - Is Arkship Fleet: **yes**
    - **Every Owned Ship:**
      - **Where:**
        - Is Arkship Ship: **yes**
        - Is Disabled: **yes**
      - +1000 Repair Amount
      - Set Disabled: **no**
      - Remove ship flag *"disabled_by_default_empire_event"*
  - **For every owned fleet:**
    - **Where:**
      - **For any owned ship where:**
        - Is Waystation Ship: **yes**
        - Is Disabled: **yes**
    - **Every Owned Ship:**
      - **Where:**
        - Is Waystation Ship: **yes**
        - Is Disabled: **yes**
      - +1000 Repair Amount
      - Set Disabled: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_becoming_subject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Consecrated Worlds: Profaned

- **Type:** Event
- **ID:** `mega.100`
- **Listed in:** [Events > mega](https://www.stnewhorizons.org/ai/events/groups/mega.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.100](https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `mega` (faction: generic, category: misc, 18 events)
- **Title:** Consecrated Worlds: Profaned (text key `mega.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ruined_system` ([image](https://www.stnewhorizons.org/pictures/ruined_system.webp))
- **Source file:** `megacorp_events.txt`

## Description

We have lost access to the objects of worship in the \[From.GetName\] system!

Grief and a profound sense of loss grips the \[Root.GetAdj\] colonies. Different from a world being declared unconsecrated, this violent denial of spiritual agency leaves the believers of \[Root.GetName\] shell-shocked and disoriented. The clergy have decreed a half-decade of mourning.

## Trigger Conditions

The event can only fire if:

- The root scope exists
- Country type is **Fail text**
- Has ascension perk **Consecrated Worlds**
- **The source:**
  - **Any System Planet:**
    - Has Carrier Flag: Consecrated
    - *@root = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Repeat while:**
  - `count = 3`
  - **The source:**
    - **Random System Planet:**
      - **Where:**
        - Has Carrier Flag: Consecrated
        - *@root = true*
      - Remove planet flag *"consecrated"*
      - *@root = true*
      - **Depending on:**
        - Trigger: Has Modifier
        - **Consecrated (Holy World):**
          - Remove modifier **"Consecrated (Venerated World)"**
          - **The root scope:**
            - Set variable *"num_consecrated_worlds"* = -4
        - **Consecrated (Venerated World):**
          - Remove modifier **"Consecrated (Venerated World)"**
          - **The root scope:**
            - Set variable *"num_consecrated_worlds"* = -3
        - **Consecrated (Respected World):**
          - Remove modifier **"Consecrated (Respected World)"**
          - **The root scope:**
            - Set variable *"num_consecrated_worlds"* = -2
        - **Consecrated (Profane World):**
          - Remove modifier **"Consecrated (Profane World)"**
          - **The root scope:**
            - Set variable *"num_consecrated_worlds"* = -1
      - **The root scope:**
        - Recalculate Consecrated World Modifier: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Has active modifier **Stellar Object Worship: Mourning**
  - **Then do:**
    - Remove modifier **"Stellar Object Worship: Mourning"**
  - Apply modifier **"Stellar Object Worship: Mourning"** for 1800 days
  - **Tooltip info:**
    - Apply modifier **"Stellar Object Worship: Mourning"** for 1800 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

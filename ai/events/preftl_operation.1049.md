# \[from.target.GetName\]: A Setback

- **Type:** Event
- **ID:** `preftl_operation.1049`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1049](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1049)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** \[from.target.GetName\]: A Setback (text key `preftl_operation.1049.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_communication_event` ([image](https://www.stnewhorizons.org/pictures/communication_event.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

We have partially succeeded in enlightening the residents of \[from.target.capital_scope.GetName\]. Despite some setbacks, we have nevertheless encouraged some basic technological progress and are confident that \[from.target.GetSpeciesAdj\] society will eventually flourish. However, their civilization may not reach the stars quite as quickly or as smoothly as we had initially hoped.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - Remember this as target *"pre_ftl_country"*
  - Set variable *"TechProgressPercentage"* = 5

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *\[pre_ftl_country.GetName\]: +\[pre_ftl_country.TechProgressPercentage\]% Technological Progression.* (key `tech_progress_gain_tt`)

### Effects

- ***Behind the scenes:***
  - **The source -> Target:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Add Situation Progress: Value:Pre Ftl Gain Tech Progress
      - `BONUS = true`
      - `-96 = true`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - -10 VALUE
  - Destroy Espionage Operation: This

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `operation_plant_advanced_knowledge_result`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

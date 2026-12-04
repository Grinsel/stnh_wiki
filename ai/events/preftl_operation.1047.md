# \[from.target.GetName\]: A Sizeable Leap

- **Type:** Event
- **ID:** `preftl_operation.1047`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1047](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1047)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** \[from.target.GetName\]: A Sizeable Leap (text key `preftl_operation.1047.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_friendly_enlightenment` ([image](https://www.stnewhorizons.org/pictures/friendly_enlightenment.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

Our operatives report good results on \[from.target.capital_scope.GetName\]! The technology and knowledge we sowed into \[from.target.GetSpeciesAdj\] society has borne fruit, nudging their civilization closer towards galactic involvement. Only time will tell what long-term impacts this may have, but for now our operatives report increased prosperity on the \[from.owner.GetPreFTLLower\] world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - Remember this as target *"pre_ftl_country"*
  - Set variable *"TechProgressPercentage"* = 12.5

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *\[pre_ftl_country.GetName\]: +\[pre_ftl_country.TechProgressPercentage\]% Technological Progression.* (key `tech_progress_gain_tt`)

### Effects

- ***Behind the scenes:***
  - **The source -> Target:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Add Situation Progress: Value:Pre Ftl Gain Tech Progress
      - `BONUS = true`
      - `48 = true`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - +5 VALUE
  - Destroy Espionage Operation: This

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `operation_plant_advanced_knowledge_result`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

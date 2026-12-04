# Disinformation Disappointment on \[from.target.GetName\]

- **Type:** Event
- **ID:** `preftl_operation.1039`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1039](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1039)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Disinformation Disappointment on \[from.target.GetName\] (text key `preftl_operation.1039.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_ship_in_orbit_2` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit_2.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From -> Target:**
  - **Depending on:**
    - Trigger: Current Awareness Level
    - **None:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. The popularity of stories about the existence of interstellar visitors is increasing rapidly.
    - **Low:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. The \[this.GetSpeciesNamePlural\] still talk openly about the existence of aliens, and many believe such tales to be fact.
    - **Medium:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. Those in positions of power talk openly about visitors from the stars. They are almost certain we exist.
    - **Fail text:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. Those in positions of power talk openly about visitors from the stars. They are almost certain we exist.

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

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

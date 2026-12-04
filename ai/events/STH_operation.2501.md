# Undine Infiltration

- **Type:** Event
- **ID:** `STH_operation.2501`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2501](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Undine Infiltration (text key `STH_operation.2501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Our infiltrator within \[Target.GetName\] has identified a list of targets that we can replace. The higher profile the target the greater the risk and higher the reward.

## Options (5)

1. Target a General.
2. Target an Admiral.
3. Target a Governor.
4. Target a Scientist.
5. Target their Ruler.

## Option 1 of 5: Target a General.

Button text key: `STH_operation.1501.a`

### Requires

The option can only be picked if:

- The source exists
- The source -> Target exists
- **The source -> Target:**
  - **For any owned leader where:**
    - Is Military Leader: **yes**
    - **None of these:**
      - Is Hero: **yes**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"undine_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Flag: Und Target General

## Option 2 of 5: Target an Admiral.

Button text key: `STH_operation.1501.b`

### Requires

The option can only be picked if:

- The source exists
- The source -> Target exists
- **The source -> Target:**
  - **For any owned leader where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Is Hero: **yes**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"undine_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Flag: Und Target Admiral

## Option 3 of 5: Target a Governor.

Button text key: `STH_operation.1501.c`

### Requires

The option can only be picked if:

- The source exists
- The source -> Target exists
- **The source -> Target:**
  - **For any owned leader where:**
    - Leader Class: Official
    - **None of these:**
      - Is Hero: **yes**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"undine_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Flag: Und Target Gov

## Option 4 of 5: Target a Scientist.

Button text key: `STH_operation.1501.d`

### Requires

The option can only be picked if:

- The source exists
- The source -> Target exists
- **The source -> Target:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - **None of these:**
      - Is Hero: **yes**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"undine_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Flag: Und Target Science

## Option 5 of 5: Target their Ruler.

Button text key: `STH_operation.1501.e`

### Requires

The option can only be picked if:

- The source exists
- The source -> Target exists
- **The source -> Target:**
  - **For any owned leader where:**
    - Is the ruler
    - **None of these:**
      - Is Hero: **yes**
      - Leader flag *"changeling_infiltrator"* is set
      - Leader flag *"undine_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Flag: Und Target Ruler

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

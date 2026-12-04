# Undine Infiltration

- **Type:** Event
- **ID:** `STH_operation.2510`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2510](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Undine Infiltration (text key `STH_operation.2510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our Infiltrators operating on \[Target.Capital.GetName\] report that the next stage of the operation can begin. The Caretaker agent should now make their way to \[Target.GetName\] space whilst end the life of the target. Additional assets will aid in the success of this mission.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Und Target Admiral OR Has Espionage Operation Flag: Und Target General OR Has Espionage Operation Flag: Und Target Science

## Description variant 2 of 2

Our Infiltrators operating on within the government on \[Target.Capital.GetName\] report that the next stage of the operation can begin now that we are close to their \[Target.GetRulerTitle\]. Our chief agent reminds us that additional assets will aid in the success of the mission.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Und Target Ruler

## Options (3)

1. Begin the Operation.
2. Invest medium resources.
3. Invest heavy resources.

## Option 1 of 3: Begin the Operation.

Button text key: `STH_operation.1510.a`

## Option 2 of 3: Invest medium resources.

Button text key: `STH_operation.1510.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 100

### Effects

- Small Fixed Influence Cost: **yes**
- Small Fixed Energy Cost: **yes**
- **The source:**
  - Apply modifier **"Increase resources level 1"**

## Option 3 of 3: Invest heavy resources.

Button text key: `STH_operation.1510.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 300

### Effects

- Small Fixed Influence Cost: **yes**
- Gain Energy Credits -300
- **The source:**
  - Apply modifier **"Increase resources level 2"**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

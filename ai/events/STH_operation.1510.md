# Dominion Security - Neutralise Target

- **Type:** Event
- **ID:** `STH_operation.1510`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1510](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Dominion Security - Neutralise Target (text key `STH_operation.1510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Mighty Founders, our Security services operating on \[Target.Capital.GetName\] report that the next stage of the operation can begin. The Founder should make their way to \[Target.GetName\] space whilst we neutralise the target. Our chief agent reminds us that additional assets will aid in the success of the mission.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target Admiral OR Has Espionage Operation Flag: Dom Target General OR Has Espionage Operation Flag: Dom Target Science

## Description variant 2 of 2

Mighty Founders, our Security services operating on within the government on \[Target.Capital.GetName\] report that the next stage of the operation can begin now that we are close to their \[Target.GetRulerTitle\]. Our chief agent reminds us that additional assets will aid in the success of the mission.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Dom Target Ruler

## Options (4)

1. Begin the Operation.
2. Invest medium resources.
3. Invest heavy resources.
4. Assign another Founder to assist.

## Option 1 of 4: Begin the Operation.

Button text key: `STH_operation.1510.a`

## Option 2 of 4: Invest medium resources.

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

## Option 3 of 4: Invest heavy resources.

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

## Option 4 of 4: Assign another Founder to assist.

Button text key: `STH_operation.1510.d`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 500
- **For any owned leader where:**
  - Has trait **Shapeshifter**

### Effects

- **The source:**
  - Apply modifier **"Increase resources level 3"**
- **The source:**
  - Set Espionage Operation Flag: Dom Infiltration Founder Bonus
- **The source:**
  - Set country flag *"espionage_shapeshifter_bonus"* (900 days)
  - **Pick a random owned leader:**
    - **Where:**
      - **The species:**
        - Is Species: Morphogenic
    - Set leader flag *"dom_infiltration_founder_leader"*
    - Remember this as target *"dom_infiltration_founder_leader"*

### Flags set

`dom_infiltration_founder_leader`, `espionage_shapeshifter_bonus`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**

## Flags set by this event

`dom_infiltration_founder_leader`, `espionage_shapeshifter_bonus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

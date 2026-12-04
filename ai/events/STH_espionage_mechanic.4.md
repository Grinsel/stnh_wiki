# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.4`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.4](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Having selected the \[From.GetName\] as the target of our diplomatic disruption campaign, the Chairwoman of the Intelligence Foreign Assessment subcommittee offers \[Root.Leader.GetName\] a range of options to consider for \[Root.Leader.GetHerHis\] approval.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Description variant 2 of 3

Having selected the \[From.GetName\] as the target of our diplomatic disruption campaign, the head of the Intelligence Foreign Assessment division offers \[Root.Leader.GetName\] a range of options to consider for \[Root.Leader.GetHerHis\] approval.

**Condition** (this text is used if):

- Has Obsidian Order: **yes**

## Description variant 3 of 3

Having selected the \[From.GetName\] as the target of our diplomatic disruption campaign, the Director of the Intelligence department of Foreign Assessments offers \[Root.Leader.GetName\] a range of options to consider for \[Root.Leader.GetHerHis\] approval.

**Condition** (this text is used if):

- Has Generic Espionage: **yes**

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Options (4)

1. Low-intensity operations.
2. Medium-intensity operations.
3. High-intensity operations.
4. Back.

## Option 1 of 4: Low-intensity operations.

Button text key: `STH_espionage_mechanic.4.a`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set country flag *"relationsSabotaged"* (600 days)
    - **Randomly choose one of:**
      - **10:**
        - **Modifier:**
          - `add = 5`
          - Pops on planet: fewer than 4000
        - **Modifier:**
          - `add = 5`
          - **The root scope:**
            - Has Counter Espionage 1: **yes**
        - **Modifier:**
          - `add = 10`
          - **The root scope:**
            - Has Counter Espionage 2: **yes**
        - **Modifier:**
          - `add = 20`
          - **The root scope:**
            - Has Counter Espionage 3: **yes**
        - **Modifier:**
          - `add = 25`
          - **The root scope:**
            - Has Counter Espionage Special: **yes**
        - Trigger event [STH_espionage_mechanic.12](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) after 90 days
      - **10:**
        - **Modifier:**
          - `add = 5`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 1: **yes**
        - **Modifier:**
          - `add = 10`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 2: **yes**
        - **Modifier:**
          - `add = 20`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 3: **yes**
        - **Modifier:**
          - `add = 25`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage Special: **yes**
        - Trigger event [STH_espionage_mechanic.14](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) after 90 days

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) (`STH_espionage_mechanic.12`)
- [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`)

### Flags set

`relationsSabotaged`

## Option 2 of 4: Medium-intensity operations.

Button text key: `STH_espionage_mechanic.4.b`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 199
- **Has Country Resource:**
  - Type: Minerals
  - Amount: more than 199
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Effects

- Gain Energy Credits -200, Minerals -200, Influence -250
- ***Behind the scenes:***
  - **The source:**
    - Set country flag *"relationsSabotaged"* (600 days)
    - **Randomly choose one of:**
      - **20:**
        - **Modifier:**
          - `add = 5`
          - Pops on planet: fewer than 4000
        - **Modifier:**
          - `add = 5`
          - **The root scope:**
            - Has policy: *"espionage_1"*
        - **Modifier:**
          - `add = 10`
          - **The root scope:**
            - Has policy: *"espionage_2"*
        - **Modifier:**
          - `add = 20`
          - **The root scope:**
            - Has policy: *"espionage_3"*
        - Trigger event [STH_espionage_mechanic.12](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) after 90 days
      - **10:**
        - **Modifier:**
          - `add = 5`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 1: **yes**
        - **Modifier:**
          - `add = 10`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 2: **yes**
        - **Modifier:**
          - `add = 20`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 3: **yes**
        - **Modifier:**
          - `add = 25`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage Special: **yes**
        - Trigger event [STH_espionage_mechanic.14](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) after 90 days

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) (`STH_espionage_mechanic.12`)
- [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`)

### Flags set

`relationsSabotaged`

## Option 3 of 4: High-intensity operations.

Button text key: `STH_espionage_mechanic.4.c`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 399
- **Has Country Resource:**
  - Type: Minerals
  - Amount: more than 399
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Effects

- Gain Energy Credits -400, Minerals -400, Influence -200
- ***Behind the scenes:***
  - **The source:**
    - Set country flag *"relationsSabotaged"* (600 days)
    - **Randomly choose one of:**
      - **40:**
        - **Modifier:**
          - `add = 5`
          - Pops on planet: fewer than 4000
        - **Modifier:**
          - `add = 5`
          - **The root scope:**
            - Has Espionage Policy 1: **yes**
        - **Modifier:**
          - `add = 10`
          - **The root scope:**
            - Has Espionage Policy 2: **yes**
        - **Modifier:**
          - `add = 20`
          - **The root scope:**
            - Has Espionage Policy 3: **yes**
        - **Modifier:**
          - `add = 25`
          - **The root scope:**
            - Has Espionage Policy Special: **yes**
        - Trigger event [STH_espionage_mechanic.12](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) after 90 days
      - **10:**
        - **Modifier:**
          - `add = 5`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 1: **yes**
        - **Modifier:**
          - `add = 10`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 2: **yes**
        - **Modifier:**
          - `add = 20`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage 3: **yes**
        - **Modifier:**
          - `add = 25`
          - The owner exists
          - **The owner:**
            - Has Counter Espionage Special: **yes**
        - Trigger event [STH_espionage_mechanic.14](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) after 90 days

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) (`STH_espionage_mechanic.12`)
- [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`)

### Flags set

`relationsSabotaged`

## Option 4 of 4: Back.

Button text key: `STH_espionage_mechanic.4.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.3](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)

## Triggered By (2)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) - via option 1 "Target the \[sabotageRelationsCandidateTargetPrior.GetName\].", option 2 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget1.GetName\] relations.", option 3 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget2.GetName\] relations.", option 4 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget3.GetName\] relations.", option 5 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget4.GetName\] relations."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`) - via option 1 "Target the \[sabotageRelationsCandidateTargetPrior.GetName\].", option 2 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget1.GetName\] relations.", option 3 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget2.GetName\] relations.", option 4 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget3.GetName\] relations.", option 5 "Target \[From.GetName\] - \[sabotageRelationsCandidateTarget4.GetName\] relations."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - from option 4
- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.12.md) (`STH_espionage_mechanic.12`) - from option 1, option 2, option 3
- [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`) <- **this event**

## Flags set by this event

`relationsSabotaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

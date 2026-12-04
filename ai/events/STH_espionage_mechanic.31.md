# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.31`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.31](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

With the \[From.GetName\] diplomatic efforts targeted for disruption, a focal point for our efforts is required.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidateTarget@Root"* is set
  - Remember this as target *"sabotageRelationsCandidateTargetPrior"*
- **The source:**
  - **Random Relation:**
    - **Where:**
      - Valid Diplomacy Espionage Target: **yes**
      - **None of these:**
        - Target "sabotageRelationsCandidateTargetPrior" exists AND Is the same as Target "sabotageRelationsCandidateTargetPrior"
        - Is the same as Root
        - Is the same as Root -> From
    - Remember this as target *"sabotageRelationsCandidateTarget1"*
  - **Random Relation:**
    - **Where:**
      - Valid Diplomacy Espionage Target: **yes**
      - **None of these:**
        - Target "sabotageRelationsCandidateTargetPrior" exists AND Is the same as Target "sabotageRelationsCandidateTargetPrior"
        - Target "sabotageRelationsCandidateTarget1" exists AND Is the same as Target "sabotageRelationsCandidateTarget1"
        - Is the same as Root
        - Is the same as Root -> From
    - Remember this as target *"sabotageRelationsCandidateTarget2"*
  - **Random Relation:**
    - **Where:**
      - Valid Diplomacy Espionage Target: **yes**
      - **None of these:**
        - Target "sabotageRelationsCandidateTargetPrior" exists AND Is the same as Target "sabotageRelationsCandidateTargetPrior"
        - Target "sabotageRelationsCandidateTarget1" exists AND Is the same as Target "sabotageRelationsCandidateTarget1"
        - Target "sabotageRelationsCandidateTarget2" exists AND Is the same as Target "sabotageRelationsCandidateTarget2"
        - Is the same as Root
        - Is the same as Root -> From
    - Remember this as target *"sabotageRelationsCandidateTarget3"*
  - **Random Relation:**
    - **Where:**
      - Valid Diplomacy Espionage Target: **yes**
      - **None of these:**
        - Target "sabotageRelationsCandidateTargetPrior" exists AND Is the same as Target "sabotageRelationsCandidateTargetPrior"
        - Target "sabotageRelationsCandidateTarget1" exists AND Is the same as Target "sabotageRelationsCandidateTarget1"
        - Target "sabotageRelationsCandidateTarget2" exists AND Is the same as Target "sabotageRelationsCandidateTarget2"
        - Target "sabotageRelationsCandidateTarget3" exists AND Is the same as Target "sabotageRelationsCandidateTarget3"
        - Is the same as Root
        - Is the same as Root -> From
    - Remember this as target *"sabotageRelationsCandidateTarget4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidateTarget@Root"* is set
  - Set country flag *"sabotageRelationsCandidateTargetTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidateTarget@Root"* is set
  - Remove country flag *"sabotageRelationsCandidateTarget@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidateTargetTemp"* is set
  - Remove country flag *"sabotageRelationsCandidateTargetTemp"*
  - Set country flag *"sabotageRelationsCandidateTarget@Root"*

## Options (7)

1. Target the \[sabotageRelationsCandidateTargetPrior.GetName\].
2. Target \[From.GetName\] - \[sabotageRelationsCandidateTarget1.GetName\] relations.
3. Target \[From.GetName\] - \[sabotageRelationsCandidateTarget2.GetName\] relations.
4. Target \[From.GetName\] - \[sabotageRelationsCandidateTarget3.GetName\] relations.
5. Target \[From.GetName\] - \[sabotageRelationsCandidateTarget4.GetName\] relations.
6. Request a new dossier of targets.
7. Back.

## Option 1 of 7: Target the \[sabotageRelationsCandidateTargetPrior.GetName\].

Button text key: `STH_espionage_mechanic.31.g`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidateTargetPrior" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidateTargetPrior" exists

### Effects

- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidateTargetPrior":**
    - Set country flag *"sabotageRelationsCandidateTarget@Root"*
  - Trigger event [STH_espionage_mechanic.4](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)

### Flags set

`sabotageRelationsCandidateTarget@Root`

## Option 2 of 7: Target \[From.GetName\] - \[sabotageRelationsCandidateTarget1.GetName\] relations.

Button text key: `STH_espionage_mechanic.31.a`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidateTarget1" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidateTarget1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidateTarget1":**
    - Set country flag *"sabotageRelationsCandidateTarget@Root"*
  - Trigger event [STH_espionage_mechanic.4](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)

### Flags set

`sabotageRelationsCandidateTarget@Root`

## Option 3 of 7: Target \[From.GetName\] - \[sabotageRelationsCandidateTarget2.GetName\] relations.

Button text key: `STH_espionage_mechanic.31.b`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidateTarget2" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidateTarget2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidateTarget2":**
    - Set country flag *"sabotageRelationsCandidateTarget@Root"*
  - Trigger event [STH_espionage_mechanic.4](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)

### Flags set

`sabotageRelationsCandidateTarget@Root`

## Option 4 of 7: Target \[From.GetName\] - \[sabotageRelationsCandidateTarget3.GetName\] relations.

Button text key: `STH_espionage_mechanic.31.c`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidateTarget3" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidateTarget3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidateTarget3":**
    - Set country flag *"sabotageRelationsCandidateTarget@Root"*
  - Trigger event [STH_espionage_mechanic.4](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)

### Flags set

`sabotageRelationsCandidateTarget@Root`

## Option 5 of 7: Target \[From.GetName\] - \[sabotageRelationsCandidateTarget4.GetName\] relations.

Button text key: `STH_espionage_mechanic.31.d`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidateTarget4" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidateTarget4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidateTarget4":**
    - Set country flag *"sabotageRelationsCandidateTarget@Root"*
  - Trigger event [STH_espionage_mechanic.4](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)

### Flags set

`sabotageRelationsCandidateTarget@Root`

## Option 6 of 7: Request a new dossier of targets.

Button text key: `STH_espionage_mechanic.31.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

## Option 7 of 7: Back.

Button text key: `STH_espionage_mechanic.31.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.3](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)

## Triggered By (2)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - via option 1 "Target the \[sabotageRelationsCandidatePrior.GetName\].", option 2 "Target the \[sabotageRelationsCandidate1.GetName\].", option 3 "Target the \[sabotageRelationsCandidate2.GetName\].", option 4 "Target the \[sabotageRelationsCandidate3.GetName\].", option 5 "Target the \[sabotageRelationsCandidate4.GetName\]."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) - via option 6 "Request a new dossier of targets."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - from option 7
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`) - from option 1, option 2, option 3, option 4, option 5
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) - from option 6

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) <- **this event**

## Flags set by this event

`sabotageRelationsCandidateTarget@Root`, `sabotageRelationsCandidateTargetTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

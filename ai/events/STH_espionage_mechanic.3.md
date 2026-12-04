# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.3`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.3](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Keeping \[Root.Capital.GetName\]'s neighbours disunited is a time-tested method of ensuring \[Root.GetSpeciesAdj\] dominance over local space.

By leaking falsified diplomatic messages, staging attacks on enemy vessels using disguised assets and other disruptive actions, we are able to sour our target's relations.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidate@Root"* is set
  - Remember this as target *"sabotageRelationsCandidatePrior"*
- **Random Neighbor Country:**
  - **Where:**
    - Valid Diplomacy Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageRelationsCandidatePrior" exists AND Is the same as Target "sabotageRelationsCandidatePrior"
      - Is the same as Root
  - Remember this as target *"sabotageRelationsCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Diplomacy Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageRelationsCandidatePrior" exists AND Is the same as Target "sabotageRelationsCandidatePrior"
      - Target "sabotageRelationsCandidate1" exists AND Is the same as Target "sabotageRelationsCandidate1"
      - Is the same as Root
  - Remember this as target *"sabotageRelationsCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Diplomacy Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageRelationsCandidatePrior" exists AND Is the same as Target "sabotageRelationsCandidatePrior"
      - Target "sabotageRelationsCandidate1" exists AND Is the same as Target "sabotageRelationsCandidate1"
      - Target "sabotageRelationsCandidate2" exists AND Is the same as Target "sabotageRelationsCandidate2"
      - Is the same as Root
  - Remember this as target *"sabotageRelationsCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Diplomacy Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageRelationsCandidatePrior" exists AND Is the same as Target "sabotageRelationsCandidatePrior"
      - Target "sabotageRelationsCandidate1" exists AND Is the same as Target "sabotageRelationsCandidate1"
      - Target "sabotageRelationsCandidate2" exists AND Is the same as Target "sabotageRelationsCandidate2"
      - Target "sabotageRelationsCandidate3" exists AND Is the same as Target "sabotageRelationsCandidate3"
      - Is the same as Root
  - Remember this as target *"sabotageRelationsCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidate@Root"* is set
  - Set country flag *"sabotageRelationsCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidate@Root"* is set
  - Remove country flag *"sabotageRelationsCandidate@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageRelationsCandidateTemp"* is set
  - Remove country flag *"sabotageRelationsCandidateTemp"*
  - Set country flag *"sabotageRelationsCandidate@Root"*

## Options (7)

1. Target the \[sabotageRelationsCandidatePrior.GetName\].
2. Target the \[sabotageRelationsCandidate1.GetName\].
3. Target the \[sabotageRelationsCandidate2.GetName\].
4. Target the \[sabotageRelationsCandidate3.GetName\].
5. Target the \[sabotageRelationsCandidate4.GetName\].
6. Request a new dossier of targets.
7. Back.

## Option 1 of 7: Target the \[sabotageRelationsCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.3.g`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidatePrior" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidatePrior" exists

### Effects

- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidatePrior":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

### Flags set

`sabotageRelationsCandidate@Root`

## Option 2 of 7: Target the \[sabotageRelationsCandidate1.GetName\].

Button text key: `STH_espionage_mechanic.3.a`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidate1" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidate1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidate1":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

### Flags set

`sabotageRelationsCandidate@Root`

## Option 3 of 7: Target the \[sabotageRelationsCandidate2.GetName\].

Button text key: `STH_espionage_mechanic.3.b`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidate2" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidate2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidate2":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

### Flags set

`sabotageRelationsCandidate@Root`

## Option 4 of 7: Target the \[sabotageRelationsCandidate3.GetName\].

Button text key: `STH_espionage_mechanic.3.c`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidate3" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidate3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidate3":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

### Flags set

`sabotageRelationsCandidate@Root`

## Option 5 of 7: Target the \[sabotageRelationsCandidate4.GetName\].

Button text key: `STH_espionage_mechanic.3.d`

### Requires

The option can only be picked if:

- Target "sabotageRelationsCandidate4" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageRelationsCandidate4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageRelationsCandidate4":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.31](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`)

### Flags set

`sabotageRelationsCandidate@Root`

## Option 6 of 7: Request a new dossier of targets.

Button text key: `STH_espionage_mechanic.3.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.3](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)

## Option 7 of 7: Back.

Button text key: `STH_espionage_mechanic.3.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (4)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - via option 6 "Request a new dossier of targets."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`) - via option 4 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) - via option 7 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`) - via option 7 "Back."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 7
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - from option 6
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.31.md) (`STH_espionage_mechanic.31`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) <- **this event**

## Flags set by this event

`sabotageRelationsCandidate@Root`, `sabotageRelationsCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

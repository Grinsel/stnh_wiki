# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.5`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.5](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The physical disruption of our enemies' planetary infrastructure can be achieved through a number of methods. Local criminal elements can be bribed, computer viruses can be emplaced, or more crudely, explosives can be triggered.

The effect is the same, facilities our target once relied upon are reduced to ruins.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - Country flag *"sabotageBuildingCandidate@Root"* is set
  - Remember this as target *"sabotageBuildingCandidatePrior"*
- **Random Neighbor Country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageBuildingCandidatePrior" exists AND Is the same as Target "sabotageBuildingCandidatePrior"
      - Is the same as Root
  - Remember this as target *"sabotageBuildingCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageBuildingCandidatePrior" exists AND Is the same as Target "sabotageBuildingCandidatePrior"
      - Target "sabotageBuildingCandidate1" exists AND Is the same as Target "sabotageBuildingCandidate1"
      - Is the same as Root
  - Remember this as target *"sabotageBuildingCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageBuildingCandidatePrior" exists AND Is the same as Target "sabotageBuildingCandidatePrior"
      - Target "sabotageBuildingCandidate1" exists AND Is the same as Target "sabotageBuildingCandidate1"
      - Target "sabotageBuildingCandidate2" exists AND Is the same as Target "sabotageBuildingCandidate2"
      - Is the same as Root
  - Remember this as target *"sabotageBuildingCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageBuildingCandidatePrior" exists AND Is the same as Target "sabotageBuildingCandidatePrior"
      - Target "sabotageBuildingCandidate1" exists AND Is the same as Target "sabotageBuildingCandidate1"
      - Target "sabotageBuildingCandidate2" exists AND Is the same as Target "sabotageBuildingCandidate2"
      - Target "sabotageBuildingCandidate3" exists AND Is the same as Target "sabotageBuildingCandidate3"
      - Is the same as Root
  - Remember this as target *"sabotageBuildingCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageBuildingCandidate@Root"* is set
  - Set country flag *"sabotageBuildingCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"sabotageBuildingCandidate@Root"* is set
  - Remove country flag *"sabotageBuildingCandidate@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageBuildingCandidateTemp"* is set
  - Remove country flag *"sabotageBuildingCandidateTemp"*
  - Set country flag *"sabotageBuildingCandidate@Root"*

## Options (7)

1. Target the \[sabotageBuildingCandidatePrior.GetName\].
2. Target the \[sabotageBuildingCandidate1.GetName\].
3. Target the \[sabotageBuildingCandidate2.GetName\].
4. Target the \[sabotageBuildingCandidate3.GetName\].
5. Target the \[sabotageBuildingCandidate4.GetName\].
6. Request a new dossier of targets.
7. Back.

## Option 1 of 7: Target the \[sabotageBuildingCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.5.g`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidatePrior" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidatePrior" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidatePrior":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.6](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)

### Flags set

`sabotageBuildingCandidate@Root`

## Option 2 of 7: Target the \[sabotageBuildingCandidate1.GetName\].

Button text key: `STH_espionage_mechanic.5.a`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidate1" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidate1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidate1":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.6](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)

### Flags set

`sabotageBuildingCandidate@Root`

## Option 3 of 7: Target the \[sabotageBuildingCandidate2.GetName\].

Button text key: `STH_espionage_mechanic.5.b`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidate2" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidate2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidate2":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.6](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)

### Flags set

`sabotageBuildingCandidate@Root`

## Option 4 of 7: Target the \[sabotageBuildingCandidate3.GetName\].

Button text key: `STH_espionage_mechanic.5.c`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidate3" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidate3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidate3":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.6](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)

### Flags set

`sabotageBuildingCandidate@Root`

## Option 5 of 7: Target the \[sabotageBuildingCandidate4.GetName\].

Button text key: `STH_espionage_mechanic.5.d`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidate4" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 199

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidate4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidate4":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.6](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)

### Flags set

`sabotageBuildingCandidate@Root`

## Option 6 of 7: Request a new dossier of targets.

Button text key: `STH_espionage_mechanic.5.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.5](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`)

## Option 7 of 7: Back.

Button text key: `STH_espionage_mechanic.5.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (2)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`) - via option 6 "Request a new dossier of targets."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 7
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`) - from option 6
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`) <- **this event**

## Flags set by this event

`sabotageBuildingCandidate@Root`, `sabotageBuildingCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

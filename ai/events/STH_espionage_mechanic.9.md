# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.9`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Sometimes a leader arises with the capacity to shape the destiny of their entire people, to forge enduring alliances between old foes. Or a scientist emerges with an instinct for discovery, pushing forward the boundaries of knowledge for the betterment of their people.

And sometimes these visionaries are not \[Root.GetSpeciesAdj\].

Using a variety of methods, our intelligence assets are able to set in place events that should result in the early demise of our enemies' best and brightest.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Remember this as target *"leaderKillCandidatePrior"*
- **Random Neighbor Country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Target "leaderKillCandidate2" exists AND Is the same as Target "leaderKillCandidate2"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Target "leaderKillCandidate2" exists AND Is the same as Target "leaderKillCandidate2"
      - Target "leaderKillCandidate3" exists AND Is the same as Target "leaderKillCandidate3"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Set country flag *"leaderKillCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Remove country flag *"leaderKillCandidate@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidateTemp"* is set
  - Remove country flag *"leaderKillCandidateTemp"*
  - Set country flag *"leaderKillCandidate@Root"*

## Options (7)

1. Target the \[leaderKillCandidatePrior.GetName\].
2. Target the \[leaderKillCandidate1.GetName\].
3. Target the \[leaderKillCandidate2.GetName\].
4. Target the \[leaderKillCandidate3.GetName\].
5. Target the \[leaderKillCandidate4.GetName\].
6. Request a new dossier of targets.
7. Back.

## Option 1 of 7: Target the \[leaderKillCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.9.g`

### Requires

The option can only be picked if:

- Target "leaderKillCandidatePrior" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Shows if

The option is only shown if:

- Target "leaderKillCandidatePrior" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "leaderKillCandidatePrior":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Option 2 of 7: Target the \[leaderKillCandidate1.GetName\].

Button text key: `STH_espionage_mechanic.9.a`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate1" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Shows if

The option is only shown if:

- Target "leaderKillCandidate1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "leaderKillCandidate1":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Option 3 of 7: Target the \[leaderKillCandidate2.GetName\].

Button text key: `STH_espionage_mechanic.9.b`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate2" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Shows if

The option is only shown if:

- Target "leaderKillCandidate2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "leaderKillCandidate2":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Option 4 of 7: Target the \[leaderKillCandidate3.GetName\].

Button text key: `STH_espionage_mechanic.9.c`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate3" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Shows if

The option is only shown if:

- Target "leaderKillCandidate3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "leaderKillCandidate3":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Option 5 of 7: Target the \[leaderKillCandidate4.GetName\].

Button text key: `STH_espionage_mechanic.9.d`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate4" exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Shows if

The option is only shown if:

- Target "leaderKillCandidate4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "leaderKillCandidate4":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.10](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)

### Flags set

`leaderKillCandidate@Root`

## Option 6 of 7: Request a new dossier of targets.

Button text key: `STH_espionage_mechanic.9.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.9](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)

## Option 7 of 7: Back.

Button text key: `STH_espionage_mechanic.9.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (3)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - via option 1 "Assassinate foreign leadership."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`) - via option 6 "Request a new dossier of targets."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 7
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`) - from option 6
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`) <- **this event**

## Flags set by this event

`leaderKillCandidate@Root`, `leaderKillCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

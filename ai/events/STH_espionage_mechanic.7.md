# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.7`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.7](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

While the fleet of the \[Root.GetName\] is rightly feared, it is sometimes more effective to use subtler methods than outright war to remove our enemies' military capacity.

Deep-cover agents can be triggered to sabotage their host vessel, traps such as cloaked minefields can be placed along patrol routes, and any number of more exotic options can be pursued.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - Country flag *"sabotageShipCandidate@Root"* is set
  - Remember this as target *"sabotageShipCandidatePrior"*
- **Random Neighbor Country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageShipCandidatePrior" exists AND Is the same as Target "sabotageShipCandidatePrior"
      - Is the same as Root
  - Remember this as target *"sabotageShipCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageShipCandidatePrior" exists AND Is the same as Target "sabotageShipCandidatePrior"
      - Target "sabotageShipCandidate1" exists AND Is the same as Target "sabotageShipCandidate1"
      - Is the same as Root
  - Remember this as target *"sabotageShipCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageShipCandidatePrior" exists AND Is the same as Target "sabotageShipCandidatePrior"
      - Target "sabotageShipCandidate1" exists AND Is the same as Target "sabotageShipCandidate1"
      - Target "sabotageShipCandidate2" exists AND Is the same as Target "sabotageShipCandidate2"
      - Is the same as Root
  - Remember this as target *"sabotageShipCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "sabotageShipCandidatePrior" exists AND Is the same as Target "sabotageShipCandidatePrior"
      - Target "sabotageShipCandidate1" exists AND Is the same as Target "sabotageShipCandidate1"
      - Target "sabotageShipCandidate2" exists AND Is the same as Target "sabotageShipCandidate2"
      - Target "sabotageShipCandidate3" exists AND Is the same as Target "sabotageShipCandidate3"
      - Is the same as Root
  - Remember this as target *"sabotageShipCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageShipCandidate@Root"* is set
  - Set country flag *"sabotageShipCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"sabotageShipCandidate@Root"* is set
  - Remove country flag *"sabotageShipCandidate@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotageShipCandidateTemp"* is set
  - Remove country flag *"sabotageShipCandidateTemp"*
  - Set country flag *"sabotageShipCandidate@Root"*

## Options (7)

1. Target the \[sabotageShipCandidatePrior.GetName\].
2. Target the \[sabotageShipCandidate1.GetName\].
3. Target the \[sabotageShipCandidate2.GetName\].
4. Target the \[sabotageShipCandidate3.GetName\].
5. Target the \[sabotageShipCandidate4.GetName\].
6. Request a new dossier of targets.
7. Back.

## Option 1 of 7: Target the \[sabotageShipCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.7.g`

### Requires

The option can only be picked if:

- Target "sabotageShipCandidatePrior" exists

### Shows if

The option is only shown if:

- Target "sabotageShipCandidatePrior" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageShipCandidatePrior":**
    - Set country flag *"sabotageShipCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.8](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)

### Flags set

`sabotageShipCandidate@Root`

## Option 2 of 7: Target the \[sabotageShipCandidate1.GetName\].

Button text key: `STH_espionage_mechanic.7.a`

### Requires

The option can only be picked if:

- Target "sabotageShipCandidate1" exists

### Shows if

The option is only shown if:

- Target "sabotageShipCandidate1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageShipCandidate1":**
    - Set country flag *"sabotageShipCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.8](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)

### Flags set

`sabotageShipCandidate@Root`

## Option 3 of 7: Target the \[sabotageShipCandidate2.GetName\].

Button text key: `STH_espionage_mechanic.7.b`

### Requires

The option can only be picked if:

- Target "sabotageShipCandidate2" exists

### Shows if

The option is only shown if:

- Target "sabotageShipCandidate2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageShipCandidate2":**
    - Set country flag *"sabotageShipCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.8](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)

### Flags set

`sabotageShipCandidate@Root`

## Option 4 of 7: Target the \[sabotageShipCandidate3.GetName\].

Button text key: `STH_espionage_mechanic.7.c`

### Requires

The option can only be picked if:

- Target "sabotageShipCandidate3" exists

### Shows if

The option is only shown if:

- Target "sabotageShipCandidate3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageShipCandidate3":**
    - Set country flag *"sabotageShipCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.8](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)

### Flags set

`sabotageShipCandidate@Root`

## Option 5 of 7: Target the \[sabotageShipCandidate4.GetName\].

Button text key: `STH_espionage_mechanic.7.d`

### Requires

The option can only be picked if:

- Target "sabotageShipCandidate4" exists

### Shows if

The option is only shown if:

- Target "sabotageShipCandidate4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "sabotageShipCandidate4":**
    - Set country flag *"sabotageShipCandidate@Root"*
  - Trigger event [STH_espionage_mechanic.8](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)

### Flags set

`sabotageShipCandidate@Root`

## Option 6 of 7: Request a new dossier of targets.

Button text key: `STH_espionage_mechanic.7.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.7](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`)

## Option 7 of 7: Back.

Button text key: `STH_espionage_mechanic.7.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (2)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`) - via option 6 "Request a new dossier of targets."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 7
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`) - from option 6
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`) <- **this event**

## Flags set by this event

`sabotageShipCandidate@Root`, `sabotageShipCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Operations Surveillance Report

- **Type:** Event
- **ID:** `STH_operation.1802`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1802](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1802)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operations Surveillance Report (text key `STH_operation.1800.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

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
    - Country flag *"sabotage_building_target1"* is set
    - *@root = true*
    - `owner = true`
  - Remember this as target *"sabotageBuildingCandidatePrior"*

## Options (1)

1. Target the \[sabotageBuildingCandidatePrior.GetName\].

## Option 1 of 1: Target the \[sabotageBuildingCandidatePrior.GetName\].

Button text key: `STH_espionage_mechanic.5.g`

### Requires

The option can only be picked if:

- Target "sabotageBuildingCandidatePrior" exists

### Shows if

The option is only shown if:

- Target "sabotageBuildingCandidatePrior" exists

### Effects

- ***Behind the scenes:***
  - **Target "sabotageBuildingCandidatePrior":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_operation.1803](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md)

### Triggers events

- [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`)

### Flags set

`sabotageBuildingCandidate@Root`

## Triggered By (1)

Events that fire this event:

- [Operations. Begin Mission](https://www.stnewhorizons.org/ai/events/STH_operation.1801.md) (`STH_operation.1801`) - via option 1 "Begin Operation."

## Triggers (1)

Events this event fires:

- [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)
- depth 6: [Public Infrastructure Targeted](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.16.md) (`STH_espionage_mechanic.16`)
- depth 7: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`)
- depth 8: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md) (`STH_operation.1802`) <- **this event**

## Flags set by this event

`sabotageBuildingCandidate@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

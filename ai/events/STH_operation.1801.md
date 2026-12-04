# Operations. Begin Mission

- **Type:** Event
- **ID:** `STH_operation.1801`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1801](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1801)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operations. Begin Mission (text key `STH_operation.1801.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description

All resources are now in place to begin the operation.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotage_building_target1@root.owner"* is set
  - Remember this as target *"sabotage_building_target1"*

## Options (1)

1. Begin Operation.

## Option 1 of 1: Begin Operation.

Button text key: `STH_operation.1801.a`

### Requires

The option can only be picked if:

- Target "sabotage building target1" exists

### Shows if

The option is only shown if:

- Target "sabotage building target1" exists

### Effects

- ***Behind the scenes:***
  - **Target "sabotage building target1":**
    - Set country flag *"sabotageBuildingCandidate@Root"*
  - Trigger event [STH_operation.1802](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md)

### Triggers events

- [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md) (`STH_operation.1802`)

### Flags set

`sabotageBuildingCandidate@Root`

## Triggers (1)

Events this event fires:

- [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md) (`STH_operation.1802`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)
- depth 6: [Public Infrastructure Targeted](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.16.md) (`STH_espionage_mechanic.16`)
- depth 7: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`)
- depth 8: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1802.md) (`STH_operation.1802`)
- depth 9: [Operations. Begin Mission](https://www.stnewhorizons.org/ai/events/STH_operation.1801.md) (`STH_operation.1801`) <- **this event**

## Flags set by this event

`sabotageBuildingCandidate@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Operations Surveillance Report

- **Type:** Event
- **ID:** `STH_operation.1701`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1701](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1701)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operations Surveillance Report (text key `STH_operation.1701.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Keeping \[Root.Capital.GetName\]'s neighbours disunited is a time-tested method of ensuring \[Root.GetSpeciesAdj\] superiority over local space.

By leaking falsified diplomatic messages, staging attacks on enemy vessels using disguised assets and other disruptive actions, we are able to sour our target's relations.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"sabotage_relationship_target1"* is set
  - Remember this as target *"sabotage_relationship_target1"*

## Options (1)

1. Target \[From.GetName\].

## Option 1 of 1: Target \[From.GetName\].

Button text key: `STH_operation.1701.a`

### Requires

The option can only be picked if:

- Target "sabotage relationship target1" exists

### Shows if

The option is only shown if:

- Target "sabotage relationship target1" exists

### Effects

- ***Behind the scenes:***
  - **Target "sabotage relationship target1":**
    - Set country flag *"sabotageRelationsCandidate@Root"*
  - Trigger event [STH_operation.1702](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`)

### Flags set

`sabotageRelationsCandidate@Root`

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1702.md) (`STH_operation.1702`)
- depth 6: [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1701.md) (`STH_operation.1701`) <- **this event**

## Flags set by this event

`sabotageRelationsCandidate@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

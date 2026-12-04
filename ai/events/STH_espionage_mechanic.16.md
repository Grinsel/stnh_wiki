# Public Infrastructure Targeted

- **Type:** Event
- **ID:** `STH_espionage_mechanic.16`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.16](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Public Infrastructure Targeted (text key `STH_espionage_mechanic.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Key planetary infrastructure on \[destroyed_random_building_planet.GetName\] has been sabotaged, rendering the location in ruins.

Initial investigations point the blame at criminal elements in the region attempting to steal high value components from their target and accidentally triggering a catastrophic feedback loop in power systems.

Suggestions of foreign involvement by fringe elements of \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration are dismissed without evidence.

**Condition** (this text is used if):

- Target "destroyed random building planet" exists
- Country flag *"espionageDetected"* is set

## Description variant 2 of 4

Our facility in orbit of \[destroyed_random_station_planet.GetName\] has been sabotaged, completely destroying the station.

Initial investigations point the blame at criminal elements in the system attempting to steal high value cargo from their target and accidentally triggering a catastrophic feedback loop in power systems.

Suggestions of foreign involvement by fringe elements of \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration are dismissed without evidence.

**Condition** (this text is used if):

- Target "destroyed random station planet" exists
- Country flag *"espionageDetected"* is set

## Description variant 3 of 4

Key planetary infrastructure on \[destroyed_random_building_planet.GetName\] has been sabotaged, rendering the location in ruins.

Initial investigations point the blame at criminal elements in the region attempting to steal high value components from their target and accidentally triggering a catastrophic feedback loop in power systems.

Suggestions of foreign involvement by fringe elements of \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration are dismissed without evidence.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- Target "destroyed random building planet" exists
- **Not:** Country flag *"espionageDetected"* is set

## Description variant 4 of 4

Our facility in orbit of \[destroyed_random_station_planet.GetName\] has been sabotaged, completely destroying the station.

Initial investigations point the blame at criminal elements in the system attempting to steal high value cargo from their target and accidentally triggering a catastrophic feedback loop in power systems.

Suggestions of foreign involvement by fringe elements of \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration are dismissed without evidence.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- Target "destroyed random station planet" exists
- **Not:** Country flag *"espionageDetected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sabotage Random Building: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_espionage_mechanic.16.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "destroyed random building planet" exists
  - **Then do:**
    - **The source:**
      - Trigger event [STH_espionage_mechanic.17](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.17.md)
  - **If the following is true:**
    - Target "destroyed random station planet" exists
  - **Then do:**
    - **The source:**
      - Trigger event [STH_espionage_mechanic.17](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.17.md)
  - Sth Register Espionage Detection: **yes**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.17.md) (`STH_espionage_mechanic.17`)

## Triggered By (2)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`) - via option 1 "Low-intensity operations.", option 2 "Medium-intensity operations.", option 3 "High-intensity operations."
- [Operations Surveillance Report](https://www.stnewhorizons.org/ai/events/STH_operation.1803.md) (`STH_operation.1803`) - via option 1 "Low-intensity operations.", option 2 "Medium-intensity operations.", option 3 "High-intensity operations."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.17.md) (`STH_espionage_mechanic.17`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.6.md) (`STH_espionage_mechanic.6`)
- depth 6: [Public Infrastructure Targeted](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.16.md) (`STH_espionage_mechanic.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

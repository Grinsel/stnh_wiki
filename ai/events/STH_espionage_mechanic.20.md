# Military Assets Sabotaged

- **Type:** Event
- **ID:** `STH_espionage_mechanic.20`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.20](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Military Assets Sabotaged (text key `STH_espionage_mechanic.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our starship the \[destroyed_random_ship.GetName\] in the \[destroyed_random_ship_fleet.GetName\] has been destroyed following a catastrophic failure with its reactor core.

Initial reports indicate responsibility for the accident lies with a faulty drive plate repair performed by a junior technician in the ship's Engineering department. Why a technician typically assigned to replicator repair duties was allowed to perform this maintenance unsupervised remains unknown.

**Condition** (this text is used if):

- Country flag *"espionageDetected"* is set

## Description variant 2 of 2

Our starship the \[destroyed_random_ship.GetName\] in the \[destroyed_random_ship_fleet.GetName\] has been destroyed following a catastrophic failure with its reactor core.

Initial reports indicate responsibility for the accident lies with a faulty drive plate repair performed by a junior technician in the ship's Engineering department. Why a technician typically assigned to replicator repair duties was allowed to perform this maintenance unsupervised remains unknown.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- **Not:** Country flag *"espionageDetected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"sabotaged_starship_targetted_country"*
- Sabotage Random Starship: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_espionage_mechanic.20.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_espionage_mechanic.21](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.21.md)
  - Sth Register Espionage Detection: **yes**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.21.md) (`STH_espionage_mechanic.21`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`) - via option 1 "Low-intensity operations.", option 2 "Medium-intensity operations.", option 3 "High-intensity operations."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.21.md) (`STH_espionage_mechanic.21`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)
- depth 6: [Military Assets Sabotaged](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.20.md) (`STH_espionage_mechanic.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

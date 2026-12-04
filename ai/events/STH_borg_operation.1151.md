# Silent Colony

- **Type:** Event
- **ID:** `STH_borg_operation.1151`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1151](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Silent Colony (text key `STH_borg.1051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Communications from the \[From.GetName\] system have stopped, with the last few messages received mentioning the approach of a large vessel with a simple geometric shape...

**Condition** (this text is used if):

- **Not all of these:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

## Description variant 2 of 2

Communications from the \[From.GetName\] system have stopped, with the last few messages received mentioning the approach of a \[FromFrom.GetSpeciesName\] vessel, slipping into a geostationary orbit...

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

## Trigger Conditions

The event can only fire if:

- FROM exists
- FROMFROM exists

## Options (3)

1. We should be cautious.
2. \[FromFrom.GetSpeciesName\] aggression will not be tolerated!
3. Prepare to investigate this mystery.

## Option 1 of 3: We should be cautious.

Button text key: `STH_borg.1051.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

### Effects

- **If the following is true:**
  - **Not:** Is at war with FROMFROM
- **Then do:**
  - Gain Influence -50, Unity -5000

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`

## Option 2 of 3: \[FromFrom.GetSpeciesName\] aggression will not be tolerated!

Button text key: `STH_borg.1051.b`

### Shows if

The option is only shown if:

- **Can Declare War:**
  - **Target:** FROMFROM
  - Attacker War Goal: Wg Borg Assimilation Defence
- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

### Effects

- **Declare War:**
  - **Target:** FROMFROM
  - Name: Colony Harvest Retaliation
  - Attacker War Goal: Wg Borg Assimilation Defence
- Trigger event [STH_borg_operation.1154](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **Less likely (x0.75)** if
  - Relative power: \[{"who":"root.from"},{"category":"fleet"},{"value":"overwhelming"}\]

### Triggers events

- [Colony Rescue](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md) (`STH_borg_operation.1154`)

## Option 3 of 3: Prepare to investigate this mystery.

Button text key: `STH_borg.1051.c`

### Shows if

The option is only shown if:

- **Not all of these:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

## Triggered By (1)

Events that fire this event:

- [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`) - via option 1 "Assimilate \[colony_harvest_target_1.GetName\] (\[colony_harvest_target_1.pops_to_harvest\] Pops).", option 2 "Assimilate \[colony_harvest_target_2.GetName\] (\[colony_harvest_target_2.pops_to_harvest\] Pops).", option 3 "Assimilate \[colony_harvest_target_3.GetName\] (\[colony_harvest_target_3.pops_to_harvest\] Pops)."

## Triggers (1)

Events this event fires:

- [Colony Rescue](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md) (`STH_borg_operation.1154`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`)
- depth 1: [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`) <- **this event**
- depth 2: [Colony Rescue](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md) (`STH_borg_operation.1154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

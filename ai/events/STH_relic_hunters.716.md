# Failure!

- **Type:** Event
- **ID:** `STH_relic_hunters.716`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.716](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.716)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Failure! (text key `STH_relic_hunters.steal_event.title_failure`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just barely passed through the border when a naval fleet on training excercises spotted them. Their ship was no match for them, so they surrendered. Fortunatly, the captain managed to scrub the computers of our involvement, and the crew convinced the naval officers of a border misunderstanding. They were released on the condition that they not return.

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set
- **Target "STH relic hunters mark country":**
  - **None of these:**
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

## Description variant 2 of 4

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just barely passed through the border when a naval fleet on training excercises spotted them. Their ship was no match for them, so they attempted to flee, to no avail. Fortunatly, the captain managed to scrub the computers of our involvement. However, the \[STH_relic_hunters_mark_country.GetName\] is not tolerant of tresspassers, and the entire crew died when the ship was destroyed.

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set
- **Target "STH relic hunters mark country":**
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

## Description variant 3 of 4

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just barely passed through the border when a naval fleet on training excercises spotted them. Their ship was no match for them, so they surrendered. Even worse, the captain told the navy officers who sent them! They were arrested and the ship impounded.

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- Country flag *"STH_relic_hunters_team_detected"* is set
- **Target "STH relic hunters mark country":**
  - **None of these:**
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

## Description variant 4 of 4

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just barely passed through the border when a naval fleet on training excercises spotted them. Their ship was no match for them, so they attempted to flee, to no avail. The ship was disabled, then boarded, and the captain told the navy officers who sent them after interrogation! The \[STH_relic_hunters_mark_country.GetName\] is not tolerant of tresspassers, and the entire crew were executed or enslaved.

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- Country flag *"STH_relic_hunters_team_detected"* is set
- **Target "STH relic hunters mark country":**
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

## Options (4)

1. They may try again using a different approach...
2. Unfortunate...
3. This does not bode well...
4. They may have recovered some of our technologies from the ship...

## Option 1 of 4: They may try again using a different approach...

Button text key: `STH_relic_hunters.steal_event.tryagain`

### Shows if

The option is only shown if:

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set
- **Not:** Country flag *"STH_relic_hunters_team_second_chance"* is set
- **Target "STH relic hunters mark country":**
  - **None of these:**
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

### Effects

- Remove country flag *"STH_relic_hunters_team_fail"*
- Set country flag *"STH_relic_hunters_team_second_chance"*
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team_detection"* = 5
- Trigger event [STH_relic_hunters.705](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) after 3 days

### Triggers events

- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)

### Flags set

`STH_relic_hunters_team_second_chance`

## Option 2 of 4: Unfortunate...

Button text key: `STH_relic_hunters.steal_event.fail`

### Shows if

The option is only shown if:

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set
- **Any one of:**
  - Country flag *"STH_relic_hunters_team_second_chance"* is set
  - **Target "STH relic hunters mark country":**
    - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- Relic Hunters Cleanup: **yes**

## Option 3 of 4: This does not bode well...

Button text key: `STH_relic_hunters.steal_event.fail_detected`

### Shows if

The option is only shown if:

- Country flag *"STH_relic_hunters_team_fail"* is set
- Country flag *"STH_relic_hunters_team_detected"* is set
- **Not:** Country flag *"STH_relic_hunters_team_ship"* is set

### Effects

- Relic Hunters Cleanup: **yes**
- **Target "STH relic hunters mark country":**
  - Apply opinion modifier *"opinion_relic_steal_attempt"* towards Target "STH relic hunters hiring country"
  - Trigger event [STH_relic_hunters.7000](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md)

### Triggers events

- [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)

## Option 4 of 4: They may have recovered some of our technologies from the ship...

Button text key: `STH_relic_hunters.steal_event.fail_detected_ship`

### Shows if

The option is only shown if:

- Country flag *"STH_relic_hunters_team_fail"* is set
- Country flag *"STH_relic_hunters_team_detected"* is set
- Country flag *"STH_relic_hunters_team_ship"* is set

### Effects

- Relic Hunters Cleanup: **yes**
- **Target "STH relic hunters mark country":**
  - Apply opinion modifier *"opinion_relic_steal_attempt"* towards Target "STH relic hunters hiring country"
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 24`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
  - Trigger event [STH_relic_hunters.7000](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md)

### Triggers events

- [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)

## Triggered By (1)

Events that fire this event:

- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.707.md) (`STH_relic_hunters.707`) - via option 1 "Risky..."

## Triggers (2)

Events this event fires:

- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`) - from option 1
- [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`) - from option 3, option 4

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.716.md) (`STH_relic_hunters.716`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_second_chance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

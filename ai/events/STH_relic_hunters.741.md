# Failure!

- **Type:** Event
- **ID:** `STH_relic_hunters.741`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.741](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.741)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Failure! (text key `STH_relic_hunters.steal_event.title_failure`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_surrender` ([image](https://www.stnewhorizons.org/pictures/surrender.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were taken down silently and swiftly, and the inner defences were neutralized minutes later. However, the vault doors were made of a material that did not give even under sustained weapons fire, and any hacking attempts were to no avail. The team was captured by the quick response forces, and told interrogators of our involvement!

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country

## Description variant 2 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were gracious escorts to the negotiation team, along with the host official, who made sure that they were welcome on the tour of the facility. As the vault doors openend, everyone gasped in awe as a treasure trove of cultural artifacts was revealed. However, from behind display cases and exhibits arose \[STH_relic_hunters_mark_country.GetInternalSecurityName\] agents! The corrupt official was not so corrupt after all! The team was captured by the quick response forces, and told interrogators of our involvement!

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country

## Description variant 3 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were mysteriously absent, and the inner defences appeared to be malfunctioning minutes later. However, the vault doors were made of a material that did not give even under sustained weapons fire, and any hacking attempts were to no avail. The team was captured by the quick response forces, and told interrogators of our involvement!

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country

## Options (2)

1. This does not bode well...
2. They may have recovered some of our technologies from the ship...

## Option 1 of 2: This does not bode well...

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

## Option 2 of 2: They may have recovered some of our technologies from the ship...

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

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`) - via option 1 "This is it!"

## Triggers (1)

Events this event fires:

- [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`) - from option 1, option 2

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

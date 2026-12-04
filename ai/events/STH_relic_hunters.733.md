# Failure!

- **Type:** Event
- **ID:** `STH_relic_hunters.733`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.733](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.733)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Failure! (text key `STH_relic_hunters.steal_event.title_failure`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just finished their first few days of work in a museum when a team of \[STH_relic_hunters_mark_country.GetInternalSecurityName\] agents stormed the building! Some of the team members had been flagged in a late background check, and therefore \[STH_relic_hunters_mark_country.GetInternalSecurityName\] dug further and was going to bring them in for questioning! Fortunatly, the team was able to shoot their way out, but now they are being hunted by \[STH_relic_hunters_mark_country.GetInternalSecurityName\] agents.

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set

## Description variant 2 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Disaster! The team had just finished their first few days of work in a museum when a team of \[STH_relic_hunters_mark_country.GetInternalSecurityName\] agents stormed the building! Some of the team members had been flagged in a late background check, and therefore \[STH_relic_hunters_mark_country.GetInternalSecurityName\] dug further and was going to bring them in for questioning! The team was unable to shoot their way out, and were captured! The team lead told the interrogators about our involvement!

**Condition** (this text is used if):

- Country flag *"STH_relic_hunters_team_fail"* is set
- Country flag *"STH_relic_hunters_team_detected"* is set

## Options (3)

1. They may try again using a different approach...
2. This does not bode well...
3. They may have recovered some of our technologies from the ship...

## Option 1 of 3: They may try again using a different approach...

Button text key: `STH_relic_hunters.steal_event.tryagain`

### Shows if

The option is only shown if:

- Country flag *"STH_relic_hunters_team_fail"* is set
- **Not:** Country flag *"STH_relic_hunters_team_detected"* is set
- **Not:** Country flag *"STH_relic_hunters_team_second_chance"* is set

### Effects

- Remove country flag *"STH_relic_hunters_team_fail"*
- Remove country flag *"STH_relic_hunters_team_bribes"*
- Set country flag *"STH_relic_hunters_team_second_chance"*
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team_detection"* = 15
- Trigger event [STH_relic_hunters.721](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) after 3 days

### Triggers events

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`)

### Flags set

`STH_relic_hunters_team_second_chance`

## Option 2 of 3: This does not bode well...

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

## Option 3 of 3: They may have recovered some of our technologies from the ship...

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

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`) - via option 1 "This should be successful..."

## Triggers (2)

Events this event fires:

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`) - from option 1
- [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`) - from option 2, option 3

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.733.md) (`STH_relic_hunters.733`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_second_chance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

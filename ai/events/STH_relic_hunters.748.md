# Success!

- **Type:** Event
- **ID:** `STH_relic_hunters.748`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.748](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.748)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Success! (text key `STH_relic_hunters.steal_event.title_success`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards accepted the team member's credentials, and the inner defences did not fire on them. The vault doors opened after entering their credentials, revealing a treasure trove of cultural artifacts, along with some precious materials and interesting documents. The team member obtained the most important looking relic, then attempted to walk out. Any questions asked were quickly deflected or justified using false transfer papers. They quickly returned to the ship and the team prepared to take off.

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Set variable *"STH_relic_hunters_team_appraisal"* = 50
      - Set variable *"STH_relic_hunters_team_detection"* = 10
    - **5:**
      - **Subtract Variable:**
        - Which: STH Relic Hunters Team Appraisal
        - `value = 100`
    - **5:**
      - **Subtract Variable:**
        - Which: STH Relic Hunters Team Appraisal
        - `value = 100`
      - Set variable *"STH_relic_hunters_team_detection"* = 100
- Set country flag *"STH_relic_hunters_team_rewards_single_relic"*
- Trigger event [STH_relic_hunters.750](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) after 14 days

### Triggers events

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`)

### Flags set

`STH_relic_hunters_team_rewards_single_relic`

## Triggered By (1)

Events that fire this event:

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) (`STH_relic_hunters.739`) - via option 1 "This should be successful..."

## Triggers (1)

Events this event fires:

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.749.md) (`STH_relic_hunters.749`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) (`STH_relic_hunters.739`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.748.md) (`STH_relic_hunters.748`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_rewards_single_relic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

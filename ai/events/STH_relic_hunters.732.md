# Success!

- **Type:** Event
- **ID:** `STH_relic_hunters.732`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.732](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.732)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Success! (text key `STH_relic_hunters.steal_event.title_success`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_analyzing_artifacts` ([image](https://www.stnewhorizons.org/pictures/analyzing_artifacts.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The team was able to find employment in a number of entry level museum positions, until their last employer mentioned that a position recently opened up at a \[STH_relic_hunters_mark_country.GetVaultName\]. The team suits up and heads over to inquire about the position.

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Set variable *"STH_relic_hunters_team_appraisal"* = 75
      - Set variable *"STH_relic_hunters_team_detection"* = 10
    - **50:**
      - Set variable *"STH_relic_hunters_team_appraisal"* = 50
      - Set variable *"STH_relic_hunters_team_detection"* = 10
- Remove country flag *"STH_relic_hunters_team_will_take_bribes"*
- Set country flag *"STH_relic_hunters_team_bribes"*
- Trigger event [STH_relic_hunters.734](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) after 14 days

### Triggers events

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`)

### Flags set

`STH_relic_hunters_team_bribes`

## Triggered By (1)

Events that fire this event:

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`) - via option 1 "This should be successful..."

## Triggers (1)

Events this event fires:

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`)
- depth 7: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.732.md) (`STH_relic_hunters.732`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_bribes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

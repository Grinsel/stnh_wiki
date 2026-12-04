# Success!

- **Type:** Event
- **ID:** `STH_relic_hunters.744`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.744](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.744)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Success! (text key `STH_relic_hunters.steal_event.title_success`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_treasure_pile` ([image](https://www.stnewhorizons.org/pictures/treasure_pile.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were not expecting the swift and sudden assault from within, and the inner defences were neutralized minutes later. The vault doors were blown open with a hefty amount of explosives, revealing a treasure trove of cultural artifacts, along with some precious materials and interesting documents. The team gathered what they could, then quickly returned to their ship and prepared to take off.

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
    - **10:**
      - Set variable *"STH_relic_hunters_team_appraisal"* = 10
      - Set variable *"STH_relic_hunters_team_detection"* = 50
- Set country flag *"STH_relic_hunters_team_rewards_exploded_vault"*
- Trigger event [STH_relic_hunters.750](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md)

### Triggers events

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`)

### Flags set

`STH_relic_hunters_team_rewards_exploded_vault`

## Triggered By (1)

Events that fire this event:

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) (`STH_relic_hunters.737`) - via option 1 "This should be successful..."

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
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.745.md) (`STH_relic_hunters.745`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) (`STH_relic_hunters.737`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.744.md) (`STH_relic_hunters.744`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_rewards_exploded_vault`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

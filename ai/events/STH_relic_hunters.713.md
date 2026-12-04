# Success!

- **Type:** Event
- **ID:** `STH_relic_hunters.713`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.713](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.713)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Success! (text key `STH_relic_hunters.steal_event.title_success`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_spy_orb` ([image](https://www.stnewhorizons.org/pictures/spyorb.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The negotiations went swiftly and the border control officer promised the team a window of time where a section of the sensor grid would undergo some unscheduled diagnostics, bringing them offline. The team waited for the window to occur and slipped through.

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Set variable *"STH_relic_hunters_team_detection"* = 5
    - **50:**
- **If the following is true:**
  - **Not:** Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set
- **Then do:**
  - Remove country flag *"STH_relic_hunters_team_bribes"*
- Trigger event [STH_relic_hunters.719](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) after 14 days

### Triggers events

- [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)

## Triggered By (1)

Events that fire this event:

- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) (`STH_relic_hunters.706`) - via option 1 "This should be successful..."

## Triggers (1)

Events this event fires:

- [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) (`STH_relic_hunters.706`)
- depth 5: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.713.md) (`STH_relic_hunters.713`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

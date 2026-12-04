# They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...

- **Type:** Event
- **ID:** `STH_relic_hunters.705`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.705](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.705)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]... (text key `STH_relic_hunters.steal_event.title_insertion`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_travel` ([image](https://www.stnewhorizons.org/pictures/ship_travel.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\], the team must now decide upon their insertion method to get past the border patrols:

The Team Lead has decided that the best course of action is to just cross the border, trying to avoid patrols and neutralizing any that they encounter.

## Options (1)

1. Risky...

## Option 1 of 1: Risky...

Button text key: `STH_relic_hunters.steal_event.risky`

### Effects

- **Randomly choose one of:**
  - **75:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"STH_relic_hunters_team_ship"* is set
      - Relative power: \[{"who":"event_target:STH_relic_hunters_mark_country"},{"category":"technology"},{"value":{"\>=":"superior"}}\]
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"STH_relic_hunters_team_specialists_nausicaan"* is set OR Country flag *"STH_relic_hunters_team_specialists_klingon"* is set OR Country flag *"STH_relic_hunters_team_specialists_orion"* is set OR Country flag *"STH_relic_hunters_team_specialists_human"* is set
    - Trigger event [STH_relic_hunters.711](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.711.md) after 3 days
  - **20:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"STH_relic_hunters_team_ship"* is set
      - Relative power: \[{"who":"event_target:STH_relic_hunters_mark_country"},{"category":"technology"},{"value":{"\<=":"inferior"}}\]
    - **Modifier:**
      - `factor = 0`
      - Country flag *"STH_relic_hunters_team_second_chance"* is set
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Trigger event [STH_relic_hunters.712](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) after 3 days
  - **5:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"STH_relic_hunters_team_ship"* is set
      - Relative power: \[{"who":"event_target:STH_relic_hunters_mark_country"},{"category":"technology"},{"value":{"\<=":"inferior"}}\]
    - **Modifier:**
      - `factor = 4`
      - Country flag *"STH_relic_hunters_team_second_chance"* is set
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Set country flag *"STH_relic_hunters_team_detected"*
    - Trigger event [STH_relic_hunters.712](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) after 3 days

### Triggers events

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.711.md) (`STH_relic_hunters.711`)
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)

### Flags set

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

## Triggered By (4)

Events that fire this event:

- [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`) - via option 1 "Good luck!"
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`) - via option 1 "They may try again using a different approach..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.714.md) (`STH_relic_hunters.714`) - via option 1 "They may try again using a different approach..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.716.md) (`STH_relic_hunters.716`) - via option 1 "They may try again using a different approach..."

## Triggers (2)

Events this event fires:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.711.md) (`STH_relic_hunters.711`) - from option 1
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

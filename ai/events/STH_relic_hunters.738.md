# The night before...

- **Type:** Event
- **ID:** `STH_relic_hunters.738`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.738](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.738)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** The night before... (text key `STH_relic_hunters.steal_event.title_execution`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_night_raid` ([image](https://www.stnewhorizons.org/pictures/night_raid.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The night before the heist, the team must decide what kind of tactics to use:

The team lead has decided that the best course of action is to make a night assault on the \[STH_relic_hunters_mark_country.GetVaultName\]: distract the guards, disrupt communications, and hack the vault doors.

## Options (1)

1. Risky...

## Option 1 of 1: Risky...

Button text key: `STH_relic_hunters.steal_event.risky`

### Effects

- **Randomly choose one of:**
  - **65:**
    - **Modifier:**
      - `factor = 1.75`
      - Country flag *"STH_relic_hunters_team_specialists_breen"* is set OR Country flag *"STH_relic_hunters_team_specialists_yridian"* is set OR Country flag *"STH_relic_hunters_team_specialists_human"* is set
    - Trigger event [STH_relic_hunters.746](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.746.md)
  - **35:**
    - **Modifier:**
      - `factor = 1.1`
      - **Target "STH relic hunters mark country":**
        - Has policy: *"counter_espionage_2"*
    - **Modifier:**
      - `factor = 1.25`
      - **Target "STH relic hunters mark country":**
        - Has policy: *"counter_espionage_3"*
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Set country flag *"STH_relic_hunters_team_detected"*
    - Trigger event [STH_relic_hunters.747](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.747.md)

### Triggers events

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.746.md) (`STH_relic_hunters.746`)
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.747.md) (`STH_relic_hunters.747`)

### Flags set

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

## Triggered By (1)

Events that fire this event:

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`) - via option 1 "Onwards!"

## Triggers (2)

Events this event fires:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.746.md) (`STH_relic_hunters.746`) - from option 1
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.747.md) (`STH_relic_hunters.747`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.747.md) (`STH_relic_hunters.747`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.738.md) (`STH_relic_hunters.738`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...

- **Type:** Event
- **ID:** `STH_relic_hunters.724`
- **Listed in:** [Events > STH_relic_hunters](groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.724](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.724)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]... (text key `STH_relic_hunters.steal_event.title_location`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_analyzing_artifacts` ([image](https://www.stnewhorizons.org/pictures/analyzing_artifacts.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

The team lead has decided that the best course of action is to seek employment in cultural institutions and museums to find out where the government might store valuable relics.

## Options (1)

1. This should be successful...

## Option 1 of 1: This should be successful...

Button text key: `STH_relic_hunters.steal_event.safe`

### Effects

- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_relic_hunters.732](STH_relic_hunters.732.md) after 21 days
    - **Modifier:**
      - `factor = 1.1`
      - Country flag *"STH_relic_hunters_team_specialists_breen"* is set OR Country flag *"STH_relic_hunters_team_specialists_yridian"* is set OR Country flag *"STH_relic_hunters_team_specialists_human"* is set
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"STH_relic_hunters_team_second_chance"* is set
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Trigger event [STH_relic_hunters.733](STH_relic_hunters.733.md) after 3 days
  - **5:**
    - **Modifier:**
      - `factor = 3`
      - Country flag *"STH_relic_hunters_team_second_chance"* is set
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
    - Trigger event [STH_relic_hunters.733](STH_relic_hunters.733.md) after 3 days

### Triggers events

- [Success!](STH_relic_hunters.732.md) (`STH_relic_hunters.732`)
- [Failure!](STH_relic_hunters.733.md) (`STH_relic_hunters.733`)

### Flags set

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

## Triggered By (1)

Events that fire this event:

- [Insertion Phase Successful!](STH_relic_hunters.719.md) (`STH_relic_hunters.719`) - via option 1 "They will make a safe landing soon..."

## Triggers (2)

Events this event fires:

- [Success!](STH_relic_hunters.732.md) (`STH_relic_hunters.732`) - from option 1
- [Failure!](STH_relic_hunters.733.md) (`STH_relic_hunters.733`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](STH_relic_hunters.724.md) (`STH_relic_hunters.724`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

---

[Events index](index.md) | [All areas](../index.md)

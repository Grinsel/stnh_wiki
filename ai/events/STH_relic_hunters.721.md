# They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...

- **Type:** Event
- **ID:** `STH_relic_hunters.721`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.721](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.721)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]... (text key `STH_relic_hunters.steal_event.title_location`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_dark_alley` ([image](https://www.stnewhorizons.org/pictures/dark_alley.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

The team lead has decided that the best course of action, until another option presents itself, is to interrogate random citizens about where their government might store valuable relics.

## Options (1)

1. Risky...

## Option 1 of 1: Risky...

Button text key: `STH_relic_hunters.steal_event.risky`

### Effects

- **Randomly choose one of:**
  - **75:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"STH_relic_hunters_team_specialists_nausicaan"* is set OR Country flag *"STH_relic_hunters_team_specialists_klingon"* is set OR Country flag *"STH_relic_hunters_team_specialists_orion"* is set OR Country flag *"STH_relic_hunters_team_specialists_human"* is set
    - Trigger event [STH_relic_hunters.726](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.726.md) after 3 days
  - **20:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"STH_relic_hunters_team_second_chance"* is set
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Trigger event [STH_relic_hunters.727](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) after 3 days
  - **5:**
    - **Modifier:**
      - `factor = 4`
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
    - Trigger event [STH_relic_hunters.727](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) after 3 days

### Triggers events

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.726.md) (`STH_relic_hunters.726`)
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) (`STH_relic_hunters.727`)

### Flags set

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

## Triggered By (5)

Events that fire this event:

- [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`) - via option 1 "They will make a safe landing soon..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) (`STH_relic_hunters.727`) - via option 1 "They may try again using a different approach..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.729.md) (`STH_relic_hunters.729`) - via option 1 "They may try again using a different approach..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.731.md) (`STH_relic_hunters.731`) - via option 1 "They may try again using a different approach..."
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.733.md) (`STH_relic_hunters.733`) - via option 1 "They may try again using a different approach..."

## Triggers (2)

Events this event fires:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.726.md) (`STH_relic_hunters.726`) - from option 1
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) (`STH_relic_hunters.727`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

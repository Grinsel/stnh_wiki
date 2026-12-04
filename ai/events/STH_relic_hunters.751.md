# It's a fake!

- **Type:** Event
- **ID:** `STH_relic_hunters.751`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.751](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.751)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** It's a fake! (text key `STH_relic_hunters.steal_event.title_fake`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

While sifting through the loot, one of the relics appears to be damaged during the return to the ship. Upon closer examination, it is revealed to be a fake artifact! Frantic examination of the rest of the loot turns up only a few real relics in the entire haul! Even worse, some time after the ship leaves orbit of \[STH_relic_hunters_mark_country.Capital.GetName\], some enemy ships appear in pursuit!

## Options (1)

1. Hopefully they can escape their pursuers...

## Option 1 of 1: Hopefully they can escape their pursuers...

Button text key: `STH_relic_hunters.751.trackers`

### Effects

- Set country flag *"STH_relic_hunters_team_rewards_fake_relics"*
- Set country flag *"STH_relic_hunters_team_detected"*
- **Randomly choose one of:**
  - **75:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"STH_relic_hunters_team_ship"* is set
      - Relative power: \[{"who":"event_target:STH_relic_hunters_mark_country"},{"category":"technology"},{"value":{"\>=":"superior"}}\]
    - **Modifier:**
      - `factor = 1.5`
      - **Any one of:**
        - Country flag *"STH_relic_hunters_team_specialists_nausicaan"* is set
        - Country flag *"STH_relic_hunters_team_specialists_klingon"* is set
        - Country flag *"STH_relic_hunters_team_specialists_orion"* is set
        - Country flag *"STH_relic_hunters_team_specialists_breen"* is set
        - Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set
        - Country flag *"STH_relic_hunters_team_specialists_yridian"* is set
        - Country flag *"STH_relic_hunters_team_specialists_human"* is set
    - Trigger event [STH_relic_hunters.755](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.755.md) after 7 days
  - **25:**
    - **Modifier:**
      - `factor = 1.25`
      - Country flag *"STH_relic_hunters_team_ship"* is set
      - Relative power: \[{"who":"event_target:STH_relic_hunters_mark_country"},{"category":"technology"},{"value":{"\<=":"inferior"}}\]
    - Set country flag *"STH_relic_hunters_team_fail"*
    - Trigger event [STH_relic_hunters.756](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md)

### Triggers events

- [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.755.md) (`STH_relic_hunters.755`)
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)

### Flags set

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`, `STH_relic_hunters_team_rewards_fake_relics`

## Triggered By (1)

Events that fire this event:

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`) - via option 1 "Let's take a look!"

## Triggers (2)

Events this event fires:

- [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.755.md) (`STH_relic_hunters.755`) - from option 1
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`) - from option 1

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
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)
- depth 8: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_detected`, `STH_relic_hunters_team_fail`, `STH_relic_hunters_team_rewards_fake_relics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

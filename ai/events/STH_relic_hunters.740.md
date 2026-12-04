# Success!

- **Type:** Event
- **ID:** `STH_relic_hunters.740`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.740](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.740)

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

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were taken down silently and swiftly, and the inner defences were neutralized minutes later. The vault doors opened after using stolen credentials, revealing a treasure trove of cultural artifacts, along with some precious materials and interesting documents. The team gathered what they could, then quickly returned to their ship and prepared to take off.

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country

## Description variant 2 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were gracious escorts to the negotiation team, along with the host official, who made sure that they were welcome on the tour of the facility. As the vault doors opened, everyone gasped in awe as a treasure trove of cultural artifacts was revealed. Then copious amount of latinum were exchanged, secret account numbers revealed and many artifacts and precious materials were moved to the ship for further study. The team quickly regrouped at their ship and prepared to take off.

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country

## Description variant 3 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The perimeter guards were mysteriously absent, and the inner defences appeared to be malfunctioning minutes later. The vault doors opened after using stolen credentials, revealing a treasure trove of cultural artifacts, along with some precious materials and interesting documents. A careful search revealed a hidden door, leading to a secondary vault further in! The team gathered everything they could get their hands on, then quickly returned to their ship and prepared to take off.

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- **If the following is true:**
  - Country flag *"STH_relic_hunters_team_specialists_orion"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_rewards_hacked_vault"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_detection"* = 10
- **Otherwise, if:**
  - Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_rewards_bought_relics"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_detection"* = 10
- **Otherwise, if:**
  - Country flag *"STH_relic_hunters_team_specialists_yridian"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_rewards_secret_vault"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_detection"* = 10
- Trigger event [STH_relic_hunters.750](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md)

### Triggers events

- [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`)

### Flags set

`STH_relic_hunters_team_rewards_bought_relics`, `STH_relic_hunters_team_rewards_hacked_vault`, `STH_relic_hunters_team_rewards_secret_vault`

## Triggered By (1)

Events that fire this event:

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`) - via option 1 "This is it!"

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
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md) (`STH_relic_hunters.740`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_rewards_bought_relics`, `STH_relic_hunters_team_rewards_hacked_vault`, `STH_relic_hunters_team_rewards_secret_vault`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

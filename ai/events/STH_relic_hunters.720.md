# They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...

- **Type:** Event
- **ID:** `STH_relic_hunters.720`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.720](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.720)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]... (text key `STH_relic_hunters.steal_event.title_location`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_tradestation_interior` ([image](https://www.stnewhorizons.org/pictures/tradestation_interior.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

As the \[STH_relic_hunters_orion_syndicate_country.GetName\] has a local branch office, the team will consult with the local Boss to gain useful information.

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country

## Description variant 2 of 5

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

As the \[STH_relic_hunters_ferengi_country.GetName\] has a local branch office, the team will consult with the local Sub-Nagus to gain useful information.

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country

## Description variant 3 of 5

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

As the \[STH_relic_hunters_yridian_country.GetName\] has a local branch office, the team will consult with the local Head Broker to gain useful information.

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country

## Description variant 4 of 5

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

As the \[STH_relic_hunters_karemman_country.GetName\] has a local branch office, the team will consult with the local Head Trader to gain useful information.

**Condition** (this text is used if):

- Target "STH relic hunters karemman country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Karemman Country

## Description variant 5 of 5

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Having landed on \[STH_relic_hunters_mark_country.Capital.GetName\], the team must now decide upon how to discover the exact location of the \[STH_relic_hunters_mark_country.GetVaultName\]:

As the \[STH_relic_hunters_norcadian_country.GetName\] has a local branch office, the team will consult with the local Arena Controller to gain useful information.

**Condition** (this text is used if):

- Target "STH relic hunters norcadian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Norcadian Country

## Options (1)

1. Hopefully they will be willing to help the team...

## Option 1 of 1: Hopefully they will be willing to help the team...

Button text key: `STH_relic_hunters.720.hopeful`

### Effects

- **If the following is true:**
  - Target "STH relic hunters orion syndicate country" exists
  - **Target "STH relic hunters mark country.capital scope":**
    - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country
  - Country flag *"STH_relic_hunters_team_specialists_orion"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_specialists_branch_support"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_appraisal"* = 100
    - Set variable *"STH_relic_hunters_team_detection"* = 5
- **Otherwise, if:**
  - Target "STH relic hunters ferengi country" exists
  - **Target "STH relic hunters mark country.capital scope":**
    - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country
  - Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_specialists_branch_support"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_appraisal"* = 100
    - Set variable *"STH_relic_hunters_team_detection"* = 5
- **Otherwise, if:**
  - Target "STH relic hunters yridian country" exists
  - **Target "STH relic hunters mark country.capital scope":**
    - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country
  - Country flag *"STH_relic_hunters_team_specialists_yridian"* is set
- **Then do:**
  - Set country flag *"STH_relic_hunters_team_specialists_branch_support"*
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_appraisal"* = 100
    - Set variable *"STH_relic_hunters_team_detection"* = 5
- **Otherwise:**
  - ***Behind the scenes:***
    - Set variable *"STH_relic_hunters_team_appraisal"* = 75
    - Set variable *"STH_relic_hunters_team_detection"* = 5
- Trigger event [STH_relic_hunters.725](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) after 14 days

### Triggers events

- [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`)

### Flags set

`STH_relic_hunters_team_specialists_branch_support`

## Triggered By (1)

Events that fire this event:

- [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`) - via option 1 "They will make a safe landing soon..."

## Triggers (1)

Events this event fires:

- [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_specialists_branch_support`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The night before...

- **Type:** Event
- **ID:** `STH_relic_hunters.735`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.735](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.735)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** The night before... (text key `STH_relic_hunters.steal_event.title_execution`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_conclave` ([image](https://www.stnewhorizons.org/pictures/conclave.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The night before the heist, the team must decide what kind of tactics to use:

The team has gained the support of the local Syndicate branch office, and therefore will be conducting a night raid, neutralizing key guards and utilizing stolen credentials and codes to access the \[STH_relic_hunters_mark_country.GetVaultName\].

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country

## Description variant 2 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The night before the heist, the team must decide what kind of tactics to use:

The team has gained the support of the local Ferengi branch office, and therefore will be conducting a targeted negotiation, bribing key officials and removing problematic individuals to effectively purchase an extended lease on the relics inside the \[STH_relic_hunters_mark_country.GetVaultName\].

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country

## Description variant 3 of 3

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

The night before the heist, the team must decide what kind of tactics to use:

The team has gained the support of the local Yridian branch office, and therefore will be conducting a night raid, blackmailing key guards and utilizing stolen credentials and codes to access the \[STH_relic_hunters_mark_country.GetVaultName\].

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country

## Options (1)

1. This is it!

## Option 1 of 1: This is it!

Button text key: `STH_relic_hunters.735.thisisit`

### Effects

- **Randomly choose one of:**
  - **95:**
    - Trigger event [STH_relic_hunters.740](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md)
  - **5:**
    - **Modifier:**
      - `factor = 1.1`
      - **Target "STH relic hunters mark country":**
        - Has policy: *"counter_espionage_2"*
    - **Modifier:**
      - `factor = 1.25`
      - **Target "STH relic hunters mark country":**
        - Has policy: *"counter_espionage_3"*
    - Trigger event [STH_relic_hunters.741](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md)

### Triggers events

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md) (`STH_relic_hunters.740`)
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`)

## Triggered By (1)

Events that fire this event:

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`) - via option 1 "Onwards!"

## Triggers (2)

Events this event fires:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md) (`STH_relic_hunters.740`) - from option 1
- [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`) - from option 1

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
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

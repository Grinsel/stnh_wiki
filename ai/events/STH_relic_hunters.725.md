# The local branch office was helpful!

- **Type:** Event
- **ID:** `STH_relic_hunters.725`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.725](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.725)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** The local branch office was helpful! (text key `STH_relic_hunters.725.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `sth_GFX_evt_ferengicargocult` ([image](https://www.stnewhorizons.org/pictures/ferengicargocult.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

As card-carrying members of the Syndicate, the team has gained the full support of the local Syndicate branch office. The \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\] was immediately located, and the local Boss gave the team more powerful weapons, schematics of the building, and credentials for the outer layers of the defences.

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country
- Country flag *"STH_relic_hunters_team_specialists_orion"* is set

## Description variant 2 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

After some negotiations and committing several crimes to establish trust, the team leader managed to gain an audience with the local Boss. They gave permission for the heist and directed the team to the \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Target "STH relic hunters orion syndicate country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Orion Syndicate Country
- **Not:** Country flag *"STH_relic_hunters_team_specialists_orion"* is set

## Description variant 3 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

As full-blooded Ferengi, the wise decision is to pay (literally) respects to the Sub-Nagus, and in return gain the full support of the local Ferengi branch office. The \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\] was immediately located, and the local Sub-Nagus gave the team insights into local trading customs and laws, as well as several corrupt officals of interest who may be persuaded to part with some cultural treasures.

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country
- Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set

## Description variant 4 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

After some negotiations and paying several bribes to meet the correct people, the team leader managed to gain an audience with the local Sub-Nagus. They approved of the heist and directed the team to the \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Target "STH relic hunters ferengi country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Ferengi Country
- **Not:** Country flag *"STH_relic_hunters_team_specialists_ferengi"* is set

## Description variant 5 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

As full-blooded Yridians, the best decision is to inform the Head Broker of the heist, and in return gain the full support of the local Yridian branch office. The \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\] was immediately located, and the local Head Broker gave the team blackmail material on the facility guards, credentials for the inner layers of the defences, and concrete rumours of a secret inner vault inside of the original.

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country
- Country flag *"STH_relic_hunters_team_specialists_yridian"* is set

## Description variant 6 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

After some negotiations and telling the local brokers some juicy rumors, the team leader managed to gain an audience with the local Head Broker. They gave permission for the heist and directed the team to the \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Target "STH relic hunters yridian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Yridian Country
- **Not:** Country flag *"STH_relic_hunters_team_specialists_yridian"* is set

## Description variant 7 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

After some negotiations and selling off some cargo, the team leader managed to gain an audience with the local Head Trader. They directed the team to the main \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Target "STH relic hunters karemman country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Karemman Country

## Description variant 8 of 8

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

After some negotiations and participating in some Tsunkatse matches, the team leader managed to gain an audience with the local Arena Controller. They directed the team to the main \[STH_relic_hunters_mark_country.GetVaultName\] containing the cultural heritage of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Target "STH relic hunters norcadian country" exists
- **Target "STH relic hunters mark country.capital scope":**
  - Corporate Branch Office: Event Target:STH Relic Hunters Norcadian Country

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- Trigger event [STH_relic_hunters.734](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) after 7 days

### Triggers events

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`)

## Triggered By (1)

Events that fire this event:

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`) - via option 1 "Hopefully they will be willing to help the team..."

## Triggers (1)

Events this event fires:

- [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`)
- depth 7: [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Location Phase Successful!

- **Type:** Event
- **ID:** `STH_relic_hunters.734`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.734](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.734)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Location Phase Successful! (text key `STH_relic_hunters.734.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_dark_alley` ([image](https://www.stnewhorizons.org/pictures/dark_alley.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through strength or cunning, the team has managed to locate a \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\]. They must now prepare for the day of the heist.

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 1

## Description variant 2 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through stealth or guile, the team has managed to locate a \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\]. They must now prepare for the day of the heist.

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 2

## Options (1)

1. Onwards!

## Option 1 of 1: Onwards!

Button text key: `STH_relic_hunters.steal_event.onwards`

### Effects

- Remove country flag *"STH_relic_hunters_team_second_chance"*
- **If the following is true:**
  - Country flag *"STH_relic_hunters_team_specialists_branch_support"* is set
- **Then do:**
  - Trigger event [STH_relic_hunters.735](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 1
  - **Target "STH relic hunters mark country":**
    - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.736](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.736.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 1
  - Country flag *"STH_relic_hunters_team_bribes"* is set
  - **Target "STH relic hunters mark country":**
    - **None of these:**
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Xenophobe** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.737](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 2
  - **Target "STH relic hunters mark country":**
    - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.738](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.738.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 2
  - Country flag *"STH_relic_hunters_team_bribes"* is set
  - **Target "STH relic hunters mark country":**
    - **None of these:**
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Xenophobe** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.739](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) after 3 days

### Triggers events

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`)
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.736.md) (`STH_relic_hunters.736`)
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) (`STH_relic_hunters.737`)
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.738.md) (`STH_relic_hunters.738`)
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) (`STH_relic_hunters.739`)

## Triggered By (5)

Events that fire this event:

- [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.726.md) (`STH_relic_hunters.726`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.728.md) (`STH_relic_hunters.728`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.730.md) (`STH_relic_hunters.730`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.732.md) (`STH_relic_hunters.732`) - via option 1 "Onwards!"

## Triggers (5)

Events this event fires:

- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`) - from option 1
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.736.md) (`STH_relic_hunters.736`) - from option 1
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) (`STH_relic_hunters.737`) - from option 1
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.738.md) (`STH_relic_hunters.738`) - from option 1
- [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) (`STH_relic_hunters.739`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`)
- depth 7: [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`)
- depth 8: [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

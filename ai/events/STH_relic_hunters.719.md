# Insertion Phase Successful!

- **Type:** Event
- **ID:** `STH_relic_hunters.719`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.719](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.719)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Insertion Phase Successful! (text key `STH_relic_hunters.719.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:STH_relic_hunters_mark_country.capital_scope`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through strength or cunning, the team has managed to get past the borders and is now orbiting \[STH_relic_hunters_mark_country.Capital.GetName\], the most likely location for the \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 1

## Description variant 2 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through stealth or guile, the team has managed to get past the borders and is now orbiting \[STH_relic_hunters_mark_country.Capital.GetName\], the most likely location for the \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\].

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 2

## Options (1)

1. They will make a safe landing soon...

## Option 1 of 1: They will make a safe landing soon...

Button text key: `STH_relic_hunters.719.landing`

### Effects

- Remove country flag *"STH_relic_hunters_team_second_chance"*
- **If the following is true:**
  - **Target "STH relic hunters mark country.capital scope":**
    - Corporate Branch Office: **yes**
- **Then do:**
  - Trigger event [STH_relic_hunters.720](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 1
  - **Target "STH relic hunters mark country":**
    - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.721](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 1
  - **Target "STH relic hunters mark country":**
    - **None of these:**
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Xenophobe** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.722](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.722.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 2
  - **Target "STH relic hunters mark country":**
    - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.723](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.723.md) after 3 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 2
  - **Target "STH relic hunters mark country":**
    - **None of these:**
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Xenophobe** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.724](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) after 3 days

### Triggers events

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`)
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`)
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.722.md) (`STH_relic_hunters.722`)
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.723.md) (`STH_relic_hunters.723`)
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`)

## Triggered By (5)

Events that fire this event:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.711.md) (`STH_relic_hunters.711`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.713.md) (`STH_relic_hunters.713`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.715.md) (`STH_relic_hunters.715`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.717.md) (`STH_relic_hunters.717`) - via option 1 "Onwards!"

## Triggers (5)

Events this event fires:

- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`) - from option 1
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`) - from option 1
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.722.md) (`STH_relic_hunters.722`) - from option 1
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.723.md) (`STH_relic_hunters.723`) - from option 1
- [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

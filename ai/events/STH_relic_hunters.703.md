# They have set course for the \[STH_relic_hunters_mark_country.GetName\]...

- **Type:** Event
- **ID:** `STH_relic_hunters.703`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.703](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.703)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** They have set course for the \[STH_relic_hunters_mark_country.GetName\]... (text key `STH_relic_hunters.703.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_hangar_bay` ([image](https://www.stnewhorizons.org/pictures/hangar_bay.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

With the team assembled, weapons loaded, explosives safely stored, supplies procured, and ship ready, the team sets course for the \[STH_relic_hunters_mark_country.GetName\] to hopefully make a big score (and make their client happy as well!)

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 1

## Description variant 2 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

With the team assembled, hacking tools primed, documents forged, supplies procured, and ship ready, the team sets course for the \[STH_relic_hunters_mark_country.GetName\] to hopefully make a big score (and make their client happy as well!)

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 2

## Options (1)

1. Good luck!

## Option 1 of 1: Good luck!

Button text key: `STH_relic_hunters.703.sendoff`

### Effects

- **If the following is true:**
  - **Target "STH relic hunters mark country":**
    - **Not:** Has Closed Borders: Event Target:STH Relic Hunters Hiring Country
- **Then do:**
  - Trigger event [STH_relic_hunters.704](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) after 31 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 1
  - **Any one of:**
    - **Not:** Country flag *"STH_relic_hunters_team_bribes"* is set
    - Country flag *"STH_relic_hunters_team_specialists_nausicaan"* is set
    - **Target "STH relic hunters mark country":**
      - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.705](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) after 31 days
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
  - Trigger event [STH_relic_hunters.706](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) after 31 days
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team"* = 2
  - **Any one of:**
    - **Not:** Country flag *"STH_relic_hunters_team_bribes"* is set
    - **Target "STH relic hunters mark country":**
      - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Gestalt Consciousness** ethic
- **Then do:**
  - Trigger event [STH_relic_hunters.707](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.707.md) after 31 days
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
  - Trigger event [STH_relic_hunters.708](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.708.md) after 31 days

### Triggers events

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) (`STH_relic_hunters.706`)
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.707.md) (`STH_relic_hunters.707`)
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.708.md) (`STH_relic_hunters.708`)

## Triggered By (1)

Events that fire this event:

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`) - via option 1 "Minimal Payout.", option 2 "Moderate Incentive.", option 3 "Backing", option 4 "Refit Their Ship"

## Triggers (5)

Events this event fires:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`) - from option 1
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`) - from option 1
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) (`STH_relic_hunters.706`) - from option 1
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.707.md) (`STH_relic_hunters.707`) - from option 1
- [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.708.md) (`STH_relic_hunters.708`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

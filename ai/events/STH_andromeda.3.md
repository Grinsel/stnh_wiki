# Clues found

- **Type:** Event
- **ID:** `STH_andromeda.3`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.3](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Clues found (text key `STH_andromeda.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Our scientists have uncovered some interesting information about the culprits who attacked our planet a high spike in X-rays consistant with an object crossing the galactic barrier. They believe that they should be able to scan for these energy reading and provide us with an early warning of future attacks.

## Options (1)

1. An extra-galactic threat?

## Option 1 of 1: An extra-galactic threat?

Button text key: `STH_andromeda.3.a`

### Effects

- Set country flag *"andromeda_pre_clue_01"*
- ***Behind the scenes:***
  - Trigger event [STH_andromeda.5](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) after 60 days (random delay up to 30 days)

### Triggers events

- [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`)

### Flags set

`andromeda_pre_clue_01`

## Triggered By (1)

Events that fire this event:

- [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`) - via option 1 "Study the attack."

## Triggers (1)

Events this event fires:

- [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`) <- **this event**

## Flags set by this event

`andromeda_pre_clue_01`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

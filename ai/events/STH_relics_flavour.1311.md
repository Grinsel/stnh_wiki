# Time Crystal Combat

- **Type:** Event
- **ID:** `STH_relics_flavour.1311`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1311](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1311)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Time Crystal Combat (text key `STH_relics_flavour.1311.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The time crystal device initially proved valuable, allowing \[Root.GetRulerTitle\] \[Root.GetRulerName\] to challenge some of those opposed to their rule and defeat them in single combat - until disaster struck.

An unfortunate duel where the time crystal device was struck by an opponent's weapon led to the device being rendered temporarily dysfunctional and leading to an opening within \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s defences, resulting in their death.

## Options (1)

1. Arrrrrgh.

## Option 1 of 1: Arrrrrgh.

Button text key: `STH_relics_flavour.1311.a`

### Effects

- Apply modifier **"Time Loop Instability"** for 720 days
- ***Behind the scenes:***
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **yes**
    - Heir: **no**
  - **Randomly choose one of:**
    - **5:**
    - **5:**
      - Trigger event [STH_relics_flavour.1302](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) after 21 days

### Triggers events

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`)

## Triggered By (1)

Events that fire this event:

- [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`) - via option 4 "Defeat leadership challengers in combat."

## Triggers (1)

Events this event fires:

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`)
- depth 1: [Time Crystal Combat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1311.md) (`STH_relics_flavour.1311`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Time Crystal Interrogations

- **Type:** Event
- **ID:** `STH_relics_flavour.1306`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1306](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1306)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Time Crystal Interrogations (text key `STH_relics_flavour.1306.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The time crystal device has proved invaluable, allowing \[Root.GetRulerTitle\] \[Root.GetRulerName\] to repeatedly question and challenge all of those in the inner circle of the government, determining lies and mistruths.

By determining whom is working for whom, and who can actively be trusted, \[Root.GetRulerTitle\] \[Root.GetRulerName\] has initiated a purge of all disloyal members of the government.

Loyalists within the ranks will now ensure stability is high amongst the populace for the next few years.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.1306.a`

### Effects

- Apply modifier **"Time Loop Stability"** for 1800 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **9:**
    - **1:**
      - Trigger event [STH_relics_flavour.1302](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) after 21 days

### Triggers events

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`)

## Triggered By (1)

Events that fire this event:

- [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`) - via option 3 "Find traitors within the ranks."

## Triggers (1)

Events this event fires:

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`)
- depth 1: [Time Crystal Interrogations](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1306.md) (`STH_relics_flavour.1306`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

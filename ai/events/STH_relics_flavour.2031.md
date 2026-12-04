# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2031`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2031](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2031)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_stone_of_gol_3` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol_3.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Locating the Privateers is a simple task with the resources available to \[Root.GetLeaderName\], but as the away team prepares to depart to the landing site - an ancient ruined structure - a vessel tries to make an escape from the surface.

Sensors indicate the vessel, which is marked with the symbol of the privateers, does not have the last part of the Stone of Gol onboard. What are your orders to the crew before beaming to the surface?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Stone Of Gol Chain
    - Counter: Clues found to the location of the parts of the Stone of Gol
    - `amount = 1`

## Options (3)

1. Let them go.
2. Destroy them.
3. Disable their engines.

## Option 1 of 3: Let them go.

Button text key: `STH_relics_flavour.2031.a`

### Effects

- **Randomly choose one of:**
  - **1:**
    - **The leader:**
      - Gain trait: **Carefree**
  - **1:**

## Option 2 of 3: Destroy them.

Button text key: `STH_relics_flavour.2031.b`

### Effects

- **Randomly choose one of:**
  - **1:**
    - **The leader:**
      - +400 Add Experience
  - **1:**

## Option 3 of 3: Disable their engines.

Button text key: `STH_relics_flavour.2031.c`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Small Fixed Latinum Reward: **yes**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `stone_of_gol_chain`

- **Title:** none in the data
- **Counters:** `stone_of_gol_clues` (goal 3)
- **Picture:** `sth_GFX_evt_stone_of_gol`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (4):** [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2010.md) (`STH_relics_flavour.2010`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2021.md) (`STH_relics_flavour.2021`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

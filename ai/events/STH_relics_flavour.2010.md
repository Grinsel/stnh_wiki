# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2010`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2010](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2010)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_stone_of_gol_1` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol_1.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The curator of the museum has declined to loan the artifact to us. There are numerous options laid before us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Stone Of Gol Chain
    - Counter: Clues found to the location of the parts of the Stone of Gol
    - `amount = 1`
- **The source:**
  - Set Site Progress Locked: **yes**

## Options (3)

1. Use diplomatic influence to go over the curator's head.
2. A substantial amount of latinum for a 'deposit'.
3. Prepare a heist!

## Option 1 of 3: Use diplomatic influence to go over the curator's head.

Button text key: `STH_relics_flavour.2010.a`

### Effects

- **The owner:**
  - Tiny Fixed Influence Cost: **yes**

## Option 2 of 3: A substantial amount of latinum for a 'deposit'.

Button text key: `STH_relics_flavour.2010.b`

### Effects

- **The owner:**
  - Medium Fixed Latinum Cost: **yes**

## Option 3 of 3: Prepare a heist!

Button text key: `STH_relics_flavour.2010.c`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `stone_of_gol_chain`

- **Title:** none in the data
- **Counters:** `stone_of_gol_clues` (goal 3)
- **Picture:** `sth_GFX_evt_stone_of_gol`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (4):** [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2021.md) (`STH_relics_flavour.2021`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2031.md) (`STH_relics_flavour.2031`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

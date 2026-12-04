# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2021`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2021](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2021)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Upon arrival over the world, the vast jungles below are in stark contrast to the arid plains of Vulcan. The second part of the Stone is believed to be here, located in an ancient Vulcan sanctuary.

The archaeologist explains that when the exiles left Vulcan, a few broke off in smaller vessels to live out the rest of their days in isolation.

It wasn't long before tunnels were made on the surface, leading deep underground.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Stone Of Gol Chain
    - Counter: Clues found to the location of the parts of the Stone of Gol
    - `amount = 1`

## Options (1)

1. Search the tunnels.

## Option 1 of 1: Search the tunnels.

Button text key: `STH_relics_flavour.2021.a`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `stone_of_gol_chain`

- **Title:** none in the data
- **Counters:** `stone_of_gol_clues` (goal 3)
- **Picture:** `sth_GFX_evt_stone_of_gol`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (4):** [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2010.md) (`STH_relics_flavour.2010`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2031.md) (`STH_relics_flavour.2031`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

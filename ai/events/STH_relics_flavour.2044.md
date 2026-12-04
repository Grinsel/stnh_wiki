# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2044`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2044](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2044)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2044.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_stone_of_gol` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

\[From.GetLeaderName\] orders their team to drop their weapons, as the archaeologist fires a psionic blast at the team. Panicking, the team reaches for their weapons but are hit by the psionic blast before getting off a shot - leaving their bodies lifeless on the floor.

When a new crew is sent from the \[From.GetName\] there is only bodies left and no sign of the Vulcan archaeologist or the Stone of Gol.

## Options (1)

1. Disaster!

## Option 1 of 1: Disaster!

Button text key: `STH_relics_flavour.2044.a`

### Effects

- **The owner:**
  - Add Relic: Stone of Gol
- **Kill leader:**
  - Class: Scientist

## Triggered By (1)

Events that fire this event:

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`) - via option 2 "Surrender."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2041.md) (`STH_relics_flavour.2041`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2042.md) (`STH_relics_flavour.2042`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2043.md) (`STH_relics_flavour.2043`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2044.md) (`STH_relics_flavour.2044`) <- **this event**
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2045.md) (`STH_relics_flavour.2045`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2046.md) (`STH_relics_flavour.2046`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

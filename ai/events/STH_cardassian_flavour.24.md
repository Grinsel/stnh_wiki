# Authorisation Denied

- **Type:** Event
- **ID:** `STH_cardassian_flavour.24`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.24](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.24)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Authorisation Denied (text key `STH_cardassian_flavour.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_galorCruiser` ([image](https://www.stnewhorizons.org/pictures/galorCruiser.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Gul \[Root.GetLeaderName\] leans over the container to the retinal scanner and holds steady as a bright red laser scans \[officer.GetHerHis\] eye. The retinal scanner turns red and a hissing noise is heard. Attempting to jump back, Gul \[Root.GetLeaderName\] watches as a blue gas puffs directly into \[officer.GetHerHis\] face, causing \[officer.GetHerHim\] to fall to the ground, shrieking loudly in pain. Poison courses through \[officer.GetHerHis\] veins as the world begins to turn red.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. Not like this...

## Option 1 of 1: Not like this...

Button text key: `STH_cardassian_flavour.24.a`

### Effects

- **Kill leader:**
  - Class: Commander
- **The owner:**
  - Tiny Fixed Influence Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`) - via option 1 "Time to see what's inside."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md)
- depth 1: [A Strange Discovery](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) (`STH_cardassian_flavour.17`)
- depth 1: [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) (`STH_cardassian_flavour.18`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) (`STH_cardassian_flavour.19`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) (`STH_cardassian_flavour.21`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

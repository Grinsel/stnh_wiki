# Authorisation Accepted

- **Type:** Event
- **ID:** `STH_cardassian_flavour.22`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.22](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.22)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Authorisation Accepted (text key `STH_cardassian_flavour.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_galorCruiser` ([image](https://www.stnewhorizons.org/pictures/galorCruiser.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Gul \[Root.GetLeaderName\] leans over the container to the retinal scanner and holds steady as a bright red laser scans \[officer.GetHerHis\] eye. The retinal scanner turns blue and a hissing noise is heard. Jumping back, Gul \[Root.GetLeaderName\] watches the container slowly depressurise and hiss open, a number of datapads spilling to the floor.

Activating the pads reveals they contain sensitive political information; the cache now clearly intended for foreign spies.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. Central Command must be informed.

## Option 1 of 1: Central Command must be informed.

Button text key: `STH_cardassian_flavour.22.a`

### Effects

- **The owner:**
  - Tiny Fixed Influence Reward: **yes**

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
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`) <- **this event**
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

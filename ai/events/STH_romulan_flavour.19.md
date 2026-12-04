# Obsidian Lockbox

- **Type:** Event
- **ID:** `STH_romulan_flavour.19`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.19](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Obsidian Lockbox (text key `STH_romulan_flavour.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

Captain \[Root.GetLeaderName\] ordered the engineering team to dismantle the device. Hours pass before the Chief Engineer enters Captain \[Root.GetLeaderName\]'s briefing room.

'Captain, the device appears to be derived from anodyne communication interception designs used by the Tal Shiar. When we investigated more closely the device powered down and we've been unable to reactivate. What do you want to do with the device?'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. Put the device in storage. This may prove useful.

## Option 1 of 1: Put the device in storage. This may prove useful.

Button text key: `STH_romulan_flavour.19.a`

### Effects

- **The leader:**
  - Gain trait: **Trickster**
- **The owner:**
  - Small Fixed Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [A strange discovery](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.17.md) (`STH_romulan_flavour.17`) - via option 1 "This must be investigated."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_romulan_flavour.26`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.26.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.26`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.26.md)
- depth 1: [A strange discovery](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.17.md) (`STH_romulan_flavour.17`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.18.md) (`STH_romulan_flavour.18`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.19.md) (`STH_romulan_flavour.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

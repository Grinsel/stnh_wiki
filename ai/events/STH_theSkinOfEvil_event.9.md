# Skin of Evil

- **Type:** Event
- **ID:** `STH_theSkinOfEvil_event.9`
- **Listed in:** [Events > STH_theSkinOfEvil_fail](https://www.stnewhorizons.org/ai/events/groups/sth-theskinofevil-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSkinOfEvil_fail` (faction: generic, category: anomaly, 13 events)
- **Title:** Skin of Evil (text key `STH_theSkinOfEvil_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSkinOfEvil10` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil10.webp))
- **Source file:** `STH_anomaly_theSkinOfEvil.txt`

## Description

Observing Armus from orbit reveals the extent of the creature's anger. Spreading across \[skinOfEvilPlanet.GetName\], the being appears to consume all animal and plant life in its path. From their remains it produces a highly toxic gas, creating vast clouds in the atmosphere that hasten the death of the remaining ecosystem and block the sunlight.

All life sustaining capacity on this planet is depleted, and \[skinOfEvilPlanet.GetName\] is now barren.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*
- **Kill leader:**
  - Class: Scientist
  - Show Notification: **no**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: SkinOfEvilPlanet@Root.Owner
  - Remember this as target *"skinOfEvilPlanet"*
  - Change Pc: Class D (Geomorteus)

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theSkinOfEvil_event.9.a`

## Triggered By (3)

Events that fire this event:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`) - via option 1 "It seems pity only angers the beast."
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.8.md) (`STH_theSkinOfEvil_event.8`) - via option 1 "Maybe we should have spared the shuttlecraft..."
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`) - via option 1 "Too bad."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`) <- **this event**
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.7.md) (`STH_theSkinOfEvil_event.7`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.8.md) (`STH_theSkinOfEvil_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

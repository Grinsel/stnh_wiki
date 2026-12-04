# Army Incoordination

- **Type:** Event
- **ID:** `STH_dominion_flavour.1085`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1085](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1085)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Army Incoordination (text key `STH_dominion_flavour.1085.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Changeling infiltrator posing as \[From.GetGeneralTitle\] \[FromFromFrom.GetName\] is in place to reduce the effectiveness of the \[From.GetName\]'s armies on \[FromFrom.GetName\] as that world is bombarded.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- FROMFROMFROM exists
- **FROMFROM:**
  - **Not:** Has active modifier **Changeling Confusion**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Apply modifier **"Changeling Confusion"** for 360 days

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dominion_flavour.1085.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

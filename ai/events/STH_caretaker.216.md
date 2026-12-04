# The Undine Rifts

- **Type:** Event
- **ID:** `STH_caretaker.216`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.216](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Undine Rifts (text key `STH_caretaker.216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Our scientists believe a concentrated burst of tetryon radiation should be enough to destablise the rifts and close them for good, cutting off our access to Fluidic space and preventing further incursions from the Undine.

## Trigger Conditions

The event can only fire if:

- Country flag *"VOY_Endgame_Undine_Fight_End"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Endgame_Undine_Fight_End"*

## Options (2)

1. Leave them.
2. Close them!

## Option 1 of 2: Leave them.

Button text key: `STH_caretaker.216.a`

## Option 2 of 2: Close them!

Button text key: `STH_caretaker.216.b`

### Effects

- **Random Megastructure:**
  - **Where:**
    - Megastructure flag *"fluidic_rift_undineSpawn1"* is set
  - Remove Megastructure: THIS
- **Random Megastructure:**
  - **Where:**
    - Megastructure flag *"fluidic_rift_undineSpawn2"* is set
  - Remove Megastructure: THIS

## Flags set by this event

`VOY_Endgame_Undine_Fight_End`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

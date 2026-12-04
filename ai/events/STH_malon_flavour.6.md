# Theta Radiation detected in our space

- **Type:** Event
- **ID:** `STH_malon_flavour.6`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.6](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Theta Radiation detected in our space (text key `STH_malon_flavour.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreigher1` ([image](https://www.stnewhorizons.org/pictures/malon1.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our environmental scientists have picked up a deposit of Theta radiation that has been dumped in one of our systems, this harmful radiation could spread to one of our nearby worlds and would decrease the living conditions on the world until it can be appropriately cleared. Our security services could find no evidence of who has used our space as a dumping ground.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_2"* is set OR Star flag *"dumping_location_3"* is set
  - **Random Galaxy Planet:**
    - **Where:**
      - Is a colony
    - Apply modifier **"Dumping Ground"** for 360 days

## Options (1)

1. This is outrageous.

## Option 1 of 1: This is outrageous.

Button text key: `STH_malon_flavour.6.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

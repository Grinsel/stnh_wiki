# Accident onboard waste disposal ship

- **Type:** Event
- **ID:** `STH_malon_flavour.10`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.10](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Accident onboard waste disposal ship (text key `STH_malon_flavour.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

\[Root.GetLeaderTitle\]! Our waste management services must report the destruction of one of our transport vessels the \[waste_destroyed_ship.GetName\] following a catastrophic breakdown of their containment systems. The ship and crew were lost with all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Destroy Ship: This
- Remember this as target *"waste_destroyed_ship"*

## Options (1)

1. It is a risky job.

## Option 1 of 1: It is a risky job.

Button text key: `STH_malon_flavour.10.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

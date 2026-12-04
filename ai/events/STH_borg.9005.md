# Science Ship Destroyed

- **Type:** Event
- **ID:** `STH_borg.9005`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9005](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Science Ship Destroyed (text key `STH_borg.9005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

\[Root.GetRulerTitle\] we have worrying news from the \[borg_science_ship.GetName\], we have lost all communications from the ship, the last transmission we received was an update log and then a broken communication from the ship. It appears they attempted to bring a number of dead drones back onboard the \[borg_science_ship.GetName\] for further study.

We received a final transmission from the \[borg_science_ship.GetName\] claiming that the Borg were attempting to take control of \[borg_science_ship.GetName\], \[borg_science_ship.GetHerHis\] final order was to activate the ships self-destruct command to prevent the ship being lost to the borg.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"borg_science_ship"*
- **The leader:**
  - Remember this as target *"borg_facility_leader"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_borg.9005.a`

### Effects

- **The leader:**
  - Gain trait: **Assimilated**
  - Transfer ownership to: Target "borgCollective"
- **The fleet:**
  - Transfer ownership to: Target "borgCollective"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Foreign Star-Eater Activated

- **Type:** Event
- **ID:** `STH_planet_destruction.203`
- **Listed in:** [Events > STH_planet_destruction](https://www.stnewhorizons.org/ai/events/groups/sth-planet-destruction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.203](https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_planet_destruction` (faction: generic, category: colony, 3 events)
- **Title:** Foreign Star-Eater Activated (text key `crisis.6182.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:destroyed_system`
- **Picture:** `GFX_evt_supernova` ([image](https://www.stnewhorizons.org/pictures/supernova.webp))
- **Source file:** `STH_planet_destruction.txt`

## Description

Telemetry received from \[destroyed_system.GetName\] indicates that the system's primary star has spontaneously gone supernova. A massive shockwave has destroyed everything in the system, and the star itself has collapsed into a black hole.

It would seem that the \[crisis_country.GetName\] now also possess Star-Eater technology!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"star_eater_alert"*
- *@event_target = true*
- `kessok_country = true`

## Options (1)

1. They must be dealt with.

## Option 1 of 1: They must be dealt with.

Button text key: `crisis.6182.a`

## Flags set by this event

`star_eater_alert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Mysterious Supernova

- **Type:** Event
- **ID:** `STH_planet_destruction.201`
- **Listed in:** [Events > STH_planet_destruction](https://www.stnewhorizons.org/ai/events/groups/sth-planet-destruction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.201](https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_planet_destruction` (faction: generic, category: colony, 3 events)
- **Title:** Mysterious Supernova (text key `crisis.6180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:destroyed_system`
- **Picture:** `GFX_evt_supernova` ([image](https://www.stnewhorizons.org/pictures/supernova.webp))
- **Source file:** `STH_planet_destruction.txt`

## Description

We are receiving puzzling subspace telemetry from the \[destroyed_system.GetName\] system. If our readings are correct, the primary star seems to have spontaneously gone supernova to devastating effect. All planets have been shattered, and any starships or stations that were present in the system must have also been destroyed. The star itself appears to have collapsed into a black hole.

Unconfirmed reports indicate a single survivor of this cataclysm - some sort of massive vessel belonging to the \[crisis_country.GetName\]...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"star_eater_alert"*
- *@event_target = true*
- `kessok_country = true`

## Options (1)

1. What are they up to?

## Option 1 of 1: What are they up to?

Button text key: `crisis.6180.a`

## Flags set by this event

`star_eater_alert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

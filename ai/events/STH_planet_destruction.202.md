# Star System Destroyed

- **Type:** Event
- **ID:** `STH_planet_destruction.202`
- **Listed in:** [Events > STH_planet_destruction](https://www.stnewhorizons.org/ai/events/groups/sth-planet-destruction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.202](https://www.stnewhorizons.org/events.html?namespace=STH_planet_destruction&selectedEvent=STH_planet_destruction.202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_planet_destruction` (faction: generic, category: colony, 3 events)
- **Title:** Star System Destroyed (text key `crisis.6181.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:destroyed_system`
- **Picture:** `GFX_evt_supernova` ([image](https://www.stnewhorizons.org/pictures/supernova.webp))
- **Source file:** `STH_planet_destruction.txt`

## Description

The entire \[destroyed_system.GetName\] system has been destroyed! A massive starship belonging to the \[crisis_country.GetName\] took up position above the primary star and somehow triggered what can only be described as a supernova, which utterly devastated the rest of the system. The star then collapsed into a black hole.

Only the \[crisis_country.GetSpeciesName\] starship, which they apparently refer to as a "Star-Eater," survived the cataclysm. Evidently, the \[crisis_country.GetName\] now possesses both the technology and the means to destroy entire star systems.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"star_eater_alert"*
- *@event_target = true*
- `kessok_country = true`

## Options (1)

1. This changes everything...

## Option 1 of 1: This changes everything...

Button text key: `crisis.6181.a`

## Flags set by this event

`star_eater_alert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

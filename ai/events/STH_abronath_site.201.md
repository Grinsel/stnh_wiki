# Shattered Crust

- **Type:** Event
- **ID:** `STH_abronath_site.201`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.201](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.201)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Shattered Crust (text key `STH_abronath_site.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

Initial examinations of the massive breach upon the surface show that this world was once a potentially viable world, until an ancient catastrophe tore a gash in it's surface leaving a roiling surface of boiling hot mantle exposed at the bottom of the chasms. The strange absence of any biologically life or bacteria around the shattered crust is another curiosity.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Find an entry point.

## Option 1 of 1: Find an entry point.

Button text key: `STH_abronath_site.201.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

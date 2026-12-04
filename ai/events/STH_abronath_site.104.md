# Subterranean Nullzone

- **Type:** Event
- **ID:** `STH_abronath_site.104`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.104](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.104)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Subterranean Nullzone (text key `STH_abronath_site.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

The landing party has reached the central chamber of the \[From.Planet.GetName\], which appears to be a vast city cavern capable of housing billions at one point, however now not even microbes exist.

Further investigation of buildings reveals many writings and unique architectural structures which seem impossible with the materials at work. A large structure in the northern part of the city seems to have a high concentration of inorganic matter surrounding it, which our teams have been able to determine is a manufactured substance, though now inert.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Investigate building.

## Option 1 of 1: Investigate building.

Button text key: `STH_abronath_site.104.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

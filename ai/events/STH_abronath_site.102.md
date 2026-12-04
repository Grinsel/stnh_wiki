# Subterranean Nullzone

- **Type:** Event
- **ID:** `STH_abronath_site.102`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.102](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.102)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Subterranean Nullzone (text key `STH_abronath_site.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

Further examination of the subterranean cavern network has uncovered an even more extensive network spanning hundreds of kilometers below the first, and caverns sculpted out of pure rock. The deployment of specially modified probes throughout the tunnel network on \[From.Planet.GetName\] could lead to uncovering a route to the largest chamber, one that spans fifty kilometers across. Current technologies cannot reproduce such an effect, so whatever made that cavern is beyond our current technology.

With careful mapping, we should be able to find an entry point and find out more about what lies beneath the surface.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Order landing party to deploy probes.

## Option 1 of 1: Order landing party to deploy probes.

Button text key: `STH_abronath_site.102.a`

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

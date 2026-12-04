# Gateways

- **Type:** Event
- **ID:** `STH_site_iconia_probe.4`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.4](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Gateways (text key `STH_site_iconia_probe.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianProbe` ([image](https://www.stnewhorizons.org/pictures/iconianProbe.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

Investigation of the facility has resulted in a vast wealth of alien technology but so far no cure for the virus which continues to affect the \[Root.GetName\], which has now raised it's shields preventing transport of the away team.

Further inside the facility, our science team has found a large gateway like device, which seems to be active. It shows numerous locations around the galaxy and if the controls can be deciphered may prove useful in returning to the ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. A conundrum.

## Option 1 of 1: A conundrum.

Button text key: `STH_site_iconia_probe.4.a`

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

# Subterranean Nullzone

- **Type:** Event
- **ID:** `STH_abronath_site.103`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.103](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.103)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Subterranean Nullzone (text key `STH_abronath_site.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

An entry point has been discovered to the subterranean network on \[From.Planet.GetName\], and the modified probes have begun their mapping of the cavern network.

So far only ruins have been discovered, in large buildings that seem extremely advanced. Small pieces of broken technology scatter the ground, a source of information perhaps. There is also no sign of outside weapons damage to see what caused this civilisation to go extinct. A strange thin layer of inorganic matter has been located throughout many of the dwellings, which seems to become thicker the further into the caverns the probes descend. The atmosphere seems safe and it may be prudent to send a landing party.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Send in the landing party.

## Option 1 of 1: Send in the landing party.

Button text key: `STH_abronath_site.103.a`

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

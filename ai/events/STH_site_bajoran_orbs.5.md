# Hunt for the Orb

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.5`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.5](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Hunt for the Orb (text key `STH_site_bajoran_orbs.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_1` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_1.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

All of a sudden \[Leader.GetName\] stops, claiming this is the spot. Grabbing a shovel the Captain begins digging in a seemingly random spot in the ground.

With little else to do but watch, the crew sit and watch as \[Leader.GetName\] frantically begins to dig into the ground.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Reveil the Orb.

## Option 1 of 1: Reveil the Orb.

Button text key: `STH_site_bajoran_orbs.5.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **The source:**
  - +4 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

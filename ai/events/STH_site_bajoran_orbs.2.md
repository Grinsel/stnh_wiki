# Hunt for the Orb

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.2`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.2](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Hunt for the Orb (text key `STH_site_bajoran_orbs.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_1` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_1.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The planet's desert is harsh and barren with little distinguishing features, yet \[Leader.GetName\] appears to be transfixed on an unseen destination, talking to some unknown beings, whom we can assume are the beings known as the Prophets. With that \[Leader.GetName\] sets off towards an unknown destination, with their away team following closely.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Take a crew to \[sth_site_orb_of_emissary.GetName\].

## Option 1 of 1: Take a crew to \[sth_site_orb_of_emissary.GetName\].

Button text key: `STH_site_bajoran_orbs.1.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The source:**
  - +1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

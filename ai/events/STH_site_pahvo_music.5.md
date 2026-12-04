# Crystalline Transmitter

- **Type:** Event
- **ID:** `STH_site_pahvo_music.5`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.5](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Crystalline Transmitter (text key `STH_site_pahvo_music.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pahvo_planet` ([image](https://www.stnewhorizons.org/pictures/pahvo_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

After negotiations with the Pahvans, who are far beyond anything else uncovered, \[Leader.GetName\] and their team continue on with the Pahvans blessing to the crystalline transmitter - in their words the transmitter is to share their harmony with outsiders and they will allowed the team to study it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Complete study of crystal transmitter.

## Option 1 of 1: Complete study of crystal transmitter.

Button text key: `STH_site_pahvo_music.5.a`

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Physics Research
  - **Give Specimen:**
    - Key: Beautiful Music from Pahvo
    - Origin: Crystalline Transmitter
- **The source -> The planet:**
  - Add deposit: **Crystal Transmitter**
  - Add deposit: **Non-corporeal Lifeforms**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

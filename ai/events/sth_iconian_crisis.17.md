# Mysterious Signal

- **Type:** Event
- **ID:** `sth_iconian_crisis.17`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.17](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.17)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Mysterious Signal (text key `sth_iconian_crisis.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Whilst running passive scans on the site \[Leader.GetName\] picks up a strange energy reading buried deep beneath the dig site. The reading is very faint but would suggest that somewhere amongst the ruins a piece of Iconian technology is still active.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Find it!

## Option 1 of 1: Find it!

Button text key: `sth_iconian_crisis.17.a`

### Effects

- **The leader:**
  - +300 Add Experience

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

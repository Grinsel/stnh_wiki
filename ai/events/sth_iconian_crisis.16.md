# An Ancient Ruin

- **Type:** Event
- **ID:** `sth_iconian_crisis.16`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.16](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.16)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** An Ancient Ruin (text key `sth_iconian_crisis.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Archeologists had suspected that this planet had once been an ancient Iconian Empire outpost, this new discovery seems to confirm that theory. The architecture, despite being heavily damaged, clearly resembled previously discovered Iconian designs.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Begin searching the area.

## Option 1 of 1: Begin searching the area.

Button text key: `sth_iconian_crisis.16.a`

### Effects

- **The leader:**
  - +200 Add Experience

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

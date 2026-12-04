# Strange Device

- **Type:** Event
- **ID:** `sth_iconian_crisis.24`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.24](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.24)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Strange Device (text key `sth_iconian_dig_site.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

\[Leader.GetName\] has reported they have uncovered a strange device on \[From.Planet.GetName\].

At a relatively shallow depth within the cave system, the away team have found an extremely odd device near a dead end. A light amount of power still passes through the device, and it bears some similarity to theoretical quantum transportation technology. The device appears to have enough power to operate a few more times before petering out, we should try to figure out how to use it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue Deeper.

## Option 1 of 1: Continue Deeper.

Button text key: `sth_iconian_dig_site.2.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The owner:**
  - Medium Scaling Latinum Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

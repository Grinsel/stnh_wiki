# Hidden Entrance

- **Type:** Event
- **ID:** `sth_iconian_crisis.23`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.23](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.23)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Hidden Entrance (text key `sth_iconian_dig_site.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

The hidden entrance to a large cave system has been uncovered thanks to the alien scanner. \[Leader.GetName\] and their away team are beginning to clear away the rock falls and securing the entranceway deep underground.

The caves themselves appear to be sturdy enough, and upon closer inspection were not naturally formed. The technology to carve the rock so deep and precise shows an advanced level of engineering by the creators.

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

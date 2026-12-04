# Gas Giant Transmission

- **Type:** Event
- **ID:** `STH_fix.165`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.165](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.165)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** Gas Giant Transmission (text key `anomaly.5003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_fixes.txt`

## Description

Finally! Well met, spacefarer! We are the Dathnak, and the planet you are orbiting is Tollok Rong - our ancestral home. It is always riveting to meet a solid, even if our last encounter with your kind was somewhat... problematic.

You have no doubt detected the radiation surges coming from our atmosphere. Tollok Rong is dying, and our species will perish unless we find a new home. We have identified a planet that would suit our physiology, but we have no means to get there. Sadly, our non-corporeal nature means we don't have much in the way of industry or technology. Will you help us?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"spock"* is set
  - Change Leader Portrait: CharSpock 02
  - Remember this as target *"spock"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

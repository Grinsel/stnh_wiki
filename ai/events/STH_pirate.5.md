# Transport Destroyed

- **Type:** Event
- **ID:** `STH_pirate.5`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.5](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Transport Destroyed (text key `STH_pirate.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

Our failure to come to the aid of the transport has resulted in the pirates destroying the ship with the loss of all hands.

## Options (1)

1. It is our duty to rescue those in trouble.

## Option 1 of 1: It is our duty to rescue those in trouble.

Button text key: `STH_pirate.3.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gorn_target_ship"* is set
  - Remove fleet flag *"gorn_target_ship"*
  - Set Event Locked: **no**
  - Destroy Fleet: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

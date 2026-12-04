# Risan Shore Leave

- **Type:** Event
- **ID:** `STH_warpcapable.26`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.26](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.26)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Risan Shore Leave (text key `STH_warpcapable.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_horgahn` ([image](https://www.stnewhorizons.org/pictures/horgahn.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

\[risa_captain.GetName\] and the crew of \[risa_ship.GetName\] return to duty following a fantastic shore leave with glowing reviews of the beautiful Risan sunsets and clear blue seas. The captain and crew feel refreshed and ready for their next mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"risa_captain"*
- Remember this as target *"risa_ship"*

## Options (1)

1. A rest for the mind and body.

## Option 1 of 1: A rest for the mind and body.

Button text key: `STH_warpcapable.26.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Small Fixed Unity Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

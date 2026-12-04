# Risan Shore Leave

- **Type:** Event
- **ID:** `STH_warpcapable.27`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.27](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.27)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Risan Shore Leave (text key `STH_warpcapable.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_risan_rain` ([image](https://www.stnewhorizons.org/pictures/risan_rain.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Not every holiday can be a good one, and despite the idyllic conditions events transpired to ruin the perfect shore leave. Lost luggage, and a malfunctioning weather system meant rain and glum moods. The crew of \[risa_ship.GetName\] were only too happy to return to the warmth and dryness of their own cabins.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"risa_captain"*
- Remember this as target *"risa_ship"*

## Options (1)

1. Maybe it will be better next time.

## Option 1 of 1: Maybe it will be better next time.

Button text key: `STH_warpcapable.27.a`

### Effects

- **The leader:**
  - -10 Add Experience
- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

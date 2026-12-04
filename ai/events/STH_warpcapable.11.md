# Bajoran Temple Visit

- **Type:** Event
- **ID:** `STH_warpcapable.11`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.11](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Bajoran Temple Visit (text key `STH_warpcapable.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

\[bajor_visit_leader.GetName\] returns from their trip from the Bajoran surface feeling refreshed and enlightened and whilst they didn't hear from the Prophets the peace and tranquility of the setting has given them a fresh energy and a valuable life experience.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"bajor_visit_leader"*

## Options (1)

1. Decline the offer.

## Option 1 of 1: Decline the offer.

Button text key: `STH_warpcapable.10.b`

### Effects

- **The leader:**
  - +25 Add Experience
- **The owner:**
  - Tiny Fixed Influence Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

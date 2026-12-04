# \[barzan_ship,GetName\] Lost exploring Wormhole

- **Type:** Event
- **ID:** `STH_warpcapable.61`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.61](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.61)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** \[barzan_ship,GetName\] Lost exploring Wormhole (text key `STH_warpcapable.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

\[Root.GetRulerTitle\] our science advisers are saddened to announce that \[barzan_ship_leader.GetName\] and the crew of \[barzan_ship.GetName\] was lost with all hands whilst investigating the mouth of the Barzan Wormhole. It seems the entrance shifted on the crew whilst they were traversing, it seems the forces within the wormhole during the shift overwhelmed the ship destroying it.

To make matters worse we can no longer find any sign of the Wormhole and it appears to have been lost forever.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"barzan_ship"*
- **The leader:**
  - Remember this as target *"barzan_ship_leader"*
- Destroy Ship: THIS

## Options (1)

1. This is a disastor.

## Option 1 of 1: This is a disastor.

Button text key: `STH_warpcapable.61.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Artisan Holos

- **Type:** Event
- **ID:** `STH_holo.3`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.3](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Artisan Holos (text key `STH_holo.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

A virtual shopkeeper in every store, or so the claim from the marketting exec state and whilst not quite the reality the new protocols double the possible calculations of these new holos meaning that they are able to provide basic functions within the commercial sector.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: The Artisan OR Has adopted tradition **The Artisan**
- **Not:** Country flag *"hologram_path_holo_2"* is set

## Options (1)

1. Continue the research

## Option 1 of 1: Continue the research

Button text key: `STH_holo.3.a`

### Effects

- **Give Technology:**
  - Tech: Advanced Holo Design
  - Message: **no**
- Set country flag *"hologram_path_holo_2"*
- Ensure Hologram Species Exist 2: **yes**

### Flags set

`hologram_path_holo_2`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_holo_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

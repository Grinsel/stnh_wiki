# Workforce Holos

- **Type:** Event
- **ID:** `STH_holo.4`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.4](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Workforce Holos (text key `STH_holo.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

A sturdier projection means one important thing, our holographic units, which so often flicker and fail to maintain a solid boundary can now be used to reliably hold tools and operate heavy machinery.

Able to work in conditions that organic life would not be suited or desireable to do so, each hologram can operate within a small radius working and provide a hard days work.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: The Workforce Program OR Has adopted tradition **The Workforce Program**
- **Not:** Country flag *"hologram_path_holo_3"* is set

## Options (1)

1. Continue the research.

## Option 1 of 1: Continue the research.

Button text key: `STH_holo.4.a`

### Effects

- **Give Technology:**
  - Tech: Holographic Design
  - Message: **no**
- Set country flag *"hologram_path_holo_3"*
- Ensure Hologram Species Exist 3: **yes**

### Flags set

`hologram_path_holo_3`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_holo_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

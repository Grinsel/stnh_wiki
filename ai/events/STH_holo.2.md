# Entertainment Holos

- **Type:** Event
- **ID:** `STH_holo.2`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.2](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Entertainment Holos (text key `STH_holo.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

The entertainment industry has longed called for interactive holograms and our research institutes have delivered. The new entertainment protocols allow content to be uploaded to the new holomatrix to bring stories and works of the imagination to life. These new holos are able to operate in more varied locations alongside their smaller emitters meaning that more of the population can interact with them outside of large holo projection rooms.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: The Hologram OR Has adopted tradition **The Hologram**
- **Not:** Country flag *"hologram_path_holo_1"* is set

## Options (1)

1. Continue the research.

## Option 1 of 1: Continue the research.

Button text key: `STH_holo.2.a`

### Effects

- **Give Technology:**
  - Tech: Basic Holographic Design
  - Message: **no**
- Set country flag *"hologram_path_holo_1"*
- Ensure Hologram Species Exist 1: **yes**

### Flags set

`hologram_path_holo_1`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_holo_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Command and Protect

- **Type:** Event
- **ID:** `STH_holo.5`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.5](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Command and Protect (text key `STH_holo.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hologram2` ([image](https://www.stnewhorizons.org/pictures/hologram2.webp))
- **Source file:** `STH_holo_events.txt`

## Description

Once a holographic security force was just a thing of the imagination, but with the advancement of AI and the refinement of holoimaging the holograms can be allowed to make choices and once given the directive to protect life will serve as a defense force and help our security operatives maintain the peace.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: Activate CMH OR Has adopted tradition **Activate CMH**
- **Not:** Country flag *"hologram_path_holo_4"* is set

## Options (1)

1. Continue the research.

## Option 1 of 1: Continue the research.

Button text key: `STH_holo.5.a`

### Effects

- **Give Technology:**
  - Tech: Holographic Expertise
  - Message: **no**
- Set country flag *"hologram_path_holo_4"*
- Ensure Hologram Species Exist 4: **yes**

### Flags set

`hologram_path_holo_4`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_holo_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

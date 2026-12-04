# Please state the nature...

- **Type:** Event
- **ID:** `STH_holo.6`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.6](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Please state the nature... (text key `STH_holo.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hologram1` ([image](https://www.stnewhorizons.org/pictures/hologram1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

Holographic technology has advanced to the point where we can now upload the collective medical an scientific databases of our entire culture into their programming. A holographic doctor in every facility or as an emergency response when no other doctor is available. The collective wisdom of past in the hands of a skilled surgeon.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: Please state the nature... OR Has adopted tradition **Please state the nature...**
- **Not:** Country flag *"hologram_path_holo_5"* is set

## Options (1)

1. Continue the research.

## Option 1 of 1: Continue the research.

Button text key: `STH_holo.6.a`

### Effects

- **Give Technology:**
  - Tech: Holographic Expertise
  - Message: **no**
- Set country flag *"hologram_path_holo_5"*
- Ensure Hologram Species Exist 5: **yes**

### Flags set

`hologram_path_holo_5`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_holo_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

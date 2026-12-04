# timeline.72

- **Type:** Event
- **ID:** `timeline.72`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.72](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Crisis
  - Override Id: Timeline Cetana
  - Override Tooltip: Cetana Crisis Event A voice calls out in the void: "My children, at last I am returned to you." Cetana, an ancient intelligence sealed away so long ago that even her name was lost to time, has awakened. Her purpose is absolute: to eliminate suffering by any means necessary. Her fleets move with cold grace, guarding her crusade to bring the galaxy to a final, unfeeling peace.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_CETANA
  - **Override Texture:**
    - background:GFX_evt_synth_queen
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

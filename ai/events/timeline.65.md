# timeline.65

- **Type:** Event
- **ID:** `timeline.65`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.65](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.65)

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
  - Override Id: Timeline Formless
  - Override Tooltip: Formless Crisis Event Would be refugees have been forced to strike back. The energy beings known as the Formless have found our galaxy to be anything but a safe haven. They will drown our universe in extraplanar invaders or die trying.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_FORMLESS
  - **Override Texture:**
    - background:GFX_evt_formless_system
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

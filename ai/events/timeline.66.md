# timeline.66

- **Type:** Event
- **ID:** `timeline.66`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.66](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.66)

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
  - Override Id: Timeline Voidworm Plague
  - Override Tooltip: Voidworm Plague Crisis Event The Nature of the Voidworms changed. Once they reached a critical amount they entered a breeding frenzy. No longer growing at a sustainable rate they now aim to extinguish all life in the galaxy, before unwittingly, ending their own cycle.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_VOIDWORM_PLAGUE
  - **Override Texture:**
    - background:GFX_evt_frenzied_voidworms
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# timeline.76

- **Type:** Event
- **ID:** `timeline.76`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.76](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.76)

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
  - Type: Timeline Galactic
  - Override Id: Timeline War In Heaven
  - Override Tooltip: War in Heaven Galactic Event The old relics rise again, as benevolent overseers and wrathful titans. The \[EVENT_TARGET_0.GetName\] and the \[EVENT_TARGET_1.GetName\], ancient rivals of a forgotten age, have rekindled their cosmic war. Their fleets eclipse the stars, demanding that the younger races kneel... or be annihilated.
  - **Override Types:**
    - country
    - country
  - **Override Text:**
    - text:TIMELINE_EVENT_WAR_IN_HEAVEN
  - **Override Texture:**
    - background:GFX_evt_crisis_declared
  - **Targets:**
    - event_target:FirstSleeper
    - event_target:SecondSleeper

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

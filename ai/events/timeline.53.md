# timeline.53

- **Type:** Event
- **ID:** `timeline.53`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.53](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.53)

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

- Set country flag *"disabled_enigmatic_fortress"*
- **Add Timeline Event:**
  - Type: Timeline Empire
  - Override Id: Timeline Encountered Leviathan
  - Override Tooltip: Leviathan Found Empire Event \[EVENT_TARGET_0.GetName\] encountered the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
  - **Override Types:**
    - country
    - country
  - **Override Text:**
    - text:TIMELINE_ENCOUNTERED_LEVIATHAN
  - **Override Texture:**
    - background:GFX_evt_astral_rift_ancient_battlegrounds_leviathan
  - **Targets:**
    - event_target:this_country
    - event_target:leviathan_story_country

## Flags set by this event

`disabled_enigmatic_fortress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

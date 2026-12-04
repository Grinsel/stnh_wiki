# timeline.37

- **Type:** Event
- **ID:** `timeline.37`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.37](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.37)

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

- **Any one of:**
  - **All of:**
    - **The source:**
      - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
    - **This scope:**
      - Country type is **Fail text**
  - **All of:**
    - **This scope:**
      - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
    - **The source:**
      - Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **The source:**
    - Remember this as target *"this_fallen_empire"*
  - **This scope:**
    - Remember this as target *"this_country"*
    - **Add Timeline Event:**
      - Type: Timeline Empire
      - Override Id: Timeline Meet Fallen Empire Discover
      - Override Tooltip: Fallen Empire Empire Event \[EVENT_TARGET_0.GetName\] encountered the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
      - **Override Types:**
        - country
        - country
      - **Override Text:**
        - text:TIMELINE_MEET_FALLEN_EMPIRE
      - **Override Texture:**
        - background:GFX_evt_fallen_empire
      - **Targets:**
        - event_target:this_country
        - event_target:this_fallen_empire
- **Otherwise:**
  - **This scope:**
    - Remember this as target *"this_fallen_empire"*
  - **The source:**
    - Remember this as target *"this_country"*
    - **Add Timeline Event:**
      - Type: Timeline Empire
      - Override Id: Timeline Meet Fallen Empire Discovered
      - Override Tooltip: Fallen Empire Empire Event \[EVENT_TARGET_0.GetName\] encountered the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
      - **Override Types:**
        - country
        - country
      - **Override Text:**
        - text:TIMELINE_MEET_FALLEN_EMPIRE
      - **Override Texture:**
        - background:GFX_evt_fallen_empire
      - **Targets:**
        - event_target:this_country
        - event_target:this_fallen_empire

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

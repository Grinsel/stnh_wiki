# timeline.5

- **Type:** Event
- **ID:** `timeline.5`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.5](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.5)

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

- **The source:**
  - Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **This scope:**
  - Remember this as target *"this_country_vassal"*
- **The source:**
  - Remember this as target *"this_country"*
  - **If the following is true:**
    - **Not:** Country flag *"first_vassal"* is set
  - **Then do:**
    - Set country flag *"first_vassal"*
    - **Add Timeline Event:**
      - Type: Timeline Milestone
      - Override Id: Timeline First Vassal
      - Override Tooltip: First Subject Milestone \[EVENT_TARGET_0.GetName\] subjugated \[EVENT_TARGET_1.GetName\] on \[GetDate\]
      - **Override Types:**
        - country
        - country
      - **Override Text:**
        - text:TIMELINE_FIRST_VASSAL
      - **Override Texture:**
        - background:GFX_evt_imperial_vassal
      - **Targets:**
        - event_target:this_country
        - event_target:this_country_vassal
  - **Otherwise:**
    - **Add Timeline Event:**
      - Type: Timeline Empire
      - Override Id: Timeline New Vassal
      - Override Tooltip: New Subject Empire Event \[EVENT_TARGET_0.GetName\] subjugated \[EVENT_TARGET_1.GetName\] on \[GetDate\]
      - **Override Types:**
        - country
        - country
      - **Override Text:**
        - text:TIMELINE_NEW_VASSAL
      - **Override Texture:**
        - background:GFX_evt_partition
      - **Targets:**
        - event_target:this_country
        - event_target:this_country_vassal
- **This scope:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Vassalized
    - Override Tooltip: Subjugated Empire Event \[EVENT_TARGET_1.GetName\] was subjugated by \[EVENT_TARGET_0.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_VASSALIZED
    - **Override Texture:**
      - background:GFX_evt_one_sided_deal
    - **Targets:**
      - event_target:this_country
      - event_target:this_country_vassal

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_becoming_subject`

## Flags set by this event

`first_vassal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

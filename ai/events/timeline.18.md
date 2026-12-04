# timeline.18

- **Type:** Event
- **ID:** `timeline.18`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.18](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.18)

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
- Days Passed: more than 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **If the following is true:**
  - **Not:** Country flag *"first_federation_formed"* is set
  - Is federation leader
- **Then do:**
  - Set country flag *"first_federation_formed"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Federation Formed
    - Override Tooltip: First Federation Milestone \[EVENT_TARGET_0.GetName\] formed a Federation on \[GetDate\]
    - **Override Types:**
      - country
    - **Override Text:**
      - text:TIMELINE_FIRST_FEDERATION_FORMED
    - **Override Texture:**
      - background:GFX_evt_federation_fleet
    - **Targets:**
      - event_target:this_country
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline Joined Federation
    - Override Tooltip: Joined Federation Empire Event \[EVENT_TARGET_0.GetName\] joined a Federation on \[GetDate\]
    - **Override Types:**
      - country
    - **Override Text:**
      - text:TIMELINE_JOIN_FEDERATION
    - **Override Texture:**
      - background:GFX_evt_federation_fleet
    - **Targets:**
      - event_target:this_country

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_join_federation`

## Flags set by this event

`first_federation_formed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

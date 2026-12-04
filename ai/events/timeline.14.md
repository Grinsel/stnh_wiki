# timeline.14

- **Type:** Event
- **ID:** `timeline.14`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.14](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.14)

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

- **The source:**
  - Remember this as target *"this_loser_country"*
- Remember this as target *"this_country"*
- **If the following is true:**
  - **Not:** Country flag *"first_war_won"* is set
- **Then do:**
  - Set country flag *"first_war_won"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First War Won
    - Override Tooltip: First War Won Milestone \[EVENT_TARGET_0.GetName\] first defeated the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_FIRST_WAR_WON
    - **Override Texture:**
      - background:GFX_evt_victorious_army
    - **Targets:**
      - event_target:this_country
      - event_target:this_loser_country
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline War Won
    - Override Tooltip: War Won Empire Event \[EVENT_TARGET_0.GetName\] defeated the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_WAR_WON
    - **Override Texture:**
      - background:GFX_evt_signing
    - **Targets:**
      - event_target:this_country
      - event_target:this_loser_country

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_won`

## Flags set by this event

`first_war_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

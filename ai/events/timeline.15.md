# timeline.15

- **Type:** Event
- **ID:** `timeline.15`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.15](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.15)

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
  - Remember this as target *"this_winner_country"*
- Remember this as target *"this_country"*
- **If the following is true:**
  - **Not:** Country flag *"first_war_lost"* is set
- **Then do:**
  - Set country flag *"first_war_lost"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First War Lost
    - Override Tooltip: First War Lost Milestone \[EVENT_TARGET_0.GetName\] was first defeated by the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_FIRST_WAR_LOST
    - **Override Texture:**
      - background:GFX_evt_sabotaged_ship
    - **Targets:**
      - event_target:this_country
      - event_target:this_winner_country
- **Otherwise:**
  - **Add Timeline Event:**
    - Type: Timeline Empire
    - Override Id: Timeline War Lost
    - Override Tooltip: War Lost Empire Event \[EVENT_TARGET_0.GetName\] was defeated by the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_WAR_LOST
    - **Override Texture:**
      - background:GFX_evt_surrender
    - **Targets:**
      - event_target:this_country
      - event_target:this_winner_country

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_lost`

## Flags set by this event

`first_war_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# timeline.41

- **Type:** Event
- **ID:** `timeline.41`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.41](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.41)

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
- **Not:** Country flag *"first_trade_deal"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **This scope:**
  - Remember this as target *"this_country_benefactor"*
- **The source:**
  - Remember this as target *"this_country"*
  - Set country flag *"first_trade_deal"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Trade Deal
    - Override Tooltip: First Trade Deal Milestone \[EVENT_TARGET_0.GetName\] signed a commercial agreement with \[EVENT_TARGET_1.GetName\] on \[GetDate\]
    - **Override Types:**
      - country
      - country
    - **Override Text:**
      - text:TIMELINE_FIRST_TRADE_DEAL
    - **Override Texture:**
      - background:GFX_evt_tradedeal
    - **Targets:**
      - event_target:this_country
      - event_target:this_country_benefactor

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_sign_commercial_pact`

## Flags set by this event

`first_trade_deal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

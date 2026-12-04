# timeline.28

- **Type:** Event
- **ID:** `timeline.28`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.28](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.28)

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
- **Not:** Country flag *"won_war_in_heaven"* is set
- **The source's source:**
  - **Using War Goal:**
    - Type: Wg War In Heaven
    - Owner: Prev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"won_war_in_heaven"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Milestone
  - Override Id: Timeline Won War In Heaven
  - Override Tooltip: Won War in Heaven Milestone \[EVENT_TARGET_0.GetName\] emerged victorious from the War in Heaven on \[GetDate\]
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_WON_WAR_IN_HEAVEN
  - **Override Texture:**
    - background:GFX_evt_ground_combat
  - **Targets:**
    - event_target:this_country

## Flags set by this event

`won_war_in_heaven`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# timeline.48

- **Type:** Event
- **ID:** `timeline.48`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.48](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.48)

## Properties

- **Event type:** Ship (`ship_event`)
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
    - **The root scope:**
      - Ship size is **Ancient Titan**
    - **The source -> The owner:**
      - Country type is **Fail text**
      - **Not:** Country flag *"first_titan"* is set
  - **All of:**
    - **The root scope:**
      - Ship size is **Juggernaut**
    - **The source -> The owner:**
      - Country type is **Fail text**
      - **Not:** Country flag *"first_juggernaut"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The root scope:**
  - Remember this as target *"this_ship"*
  - **Depending on:**
    - Trigger: Is Ship Size
    - **Ancient Titan:**
      - **The source -> The owner:**
        - Set country flag *"first_titan"*
    - **Juggernaut:**
      - **The source -> The owner:**
        - Set country flag *"first_juggernaut"*
- **The source -> The owner:**
  - Remember this as target *"this_country"*
  - **Add Timeline Event:**
    - Type: Timeline Milestone
    - Override Id: Timeline First Big Ship
    - Override Tooltip: First \[EVENT_TARGET_1.GetShipSizeName\] Milestone \[EVENT_TARGET_0.GetName\] first assembled a \[EVENT_TARGET_1.GetShipSizeName\], the \[EVENT_TARGET_1.GetName\], on \[GetDate\]
    - **Override Types:**
      - country
      - ship
    - **Override Text:**
      - text:TIMELINE_FIRST_BIG_SHIP
    - **Override Texture:**
      - background:GFX_evt_megashipyard
    - **Targets:**
      - event_target:this_country
      - event_target:this_ship

## Flags set by this event

`first_juggernaut`, `first_titan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

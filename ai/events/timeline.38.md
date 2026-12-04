# timeline.38

- **Type:** Event
- **ID:** `timeline.38`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.38](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.38)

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
- **Any one of:**
  - **All of:**
    - Country flag *"destroyed_curator"* is set
    - **Not:** Country flag *"destroyed_curator_timeline_event"* is set
  - **All of:**
    - Country flag *"destroyed_trader"* is set
    - **Not:** Country flag *"destroyed_trader_timeline_event"* is set
  - **All of:**
    - Country flag *"destroyed_artist"* is set
    - **Not:** Country flag *"destroyed_artist_timeline_event"* is set
  - **All of:**
    - Country flag *"destroyed_salvager"* is set
    - **Not:** Country flag *"destroyed_salvager_timeline_event"* is set
  - **All of:**
    - Country flag *"destroyed_shroudwalkers"* is set
    - **Not:** Country flag *"destroyed_shroudwalkers_timeline_event"* is set
  - **All of:**
    - Country flag *"destroyed_mercs"* is set
    - **Not:** Country flag *"destroyed_mercs_timeline_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"this_enclave"*
- Remember this as target *"this_country"*
- **If the following is true:**
  - Country flag *"destroyed_curator"* is set
  - **Not:** Country flag *"destroyed_curator_timeline_event"* is set
- **Then do:**
  - Set country flag *"destroyed_curator_timeline_event"*
- **Otherwise, if:**
  - Country flag *"destroyed_trader"* is set
  - **Not:** Country flag *"destroyed_trader_timeline_event"* is set
- **Then do:**
  - Set country flag *"destroyed_trader_timeline_event"*
- **Otherwise, if:**
  - Country flag *"destroyed_artist"* is set
  - **Not:** Country flag *"destroyed_artist_timeline_event"* is set
- **Then do:**
  - Set country flag *"destroyed_artist_timeline_event"*
- **Otherwise, if:**
  - Country flag *"destroyed_salvager"* is set
  - **Not:** Country flag *"destroyed_salvager_timeline_event"* is set
- **Then do:**
  - Set country flag *"destroyed_salvager_timeline_event"*
- **Otherwise, if:**
  - Country flag *"destroyed_shroudwalkers"* is set
  - **Not:** Country flag *"destroyed_shroudwalkers_timeline_event"* is set
- **Then do:**
  - Set country flag *"destroyed_shroudwalkers_timeline_event"*
- **Otherwise:**
  - Set country flag *"destroyed_mercs_timeline_event"*
- **Add Timeline Event:**
  - Type: Timeline Empire
  - Override Id: Timeline Enclave Destroyed
  - Override Tooltip: Enclave Destroyed Empire Event \[EVENT_TARGET_0.GetName\] destroyed the \[EVENT_TARGET_1.GetName\] on \[GetDate\]
  - **Override Types:**
    - country
    - country
  - **Override Text:**
    - text:TIMELINE_ENCLAVE_DESTROYED
  - **Override Texture:**
    - background:GFX_evt_enclave_overlord
  - **Targets:**
    - event_target:this_country
    - event_target:this_enclave

## Flags set by this event

`destroyed_artist_timeline_event`, `destroyed_curator_timeline_event`, `destroyed_mercs_timeline_event`, `destroyed_salvager_timeline_event`, `destroyed_shroudwalkers_timeline_event`, `destroyed_trader_timeline_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

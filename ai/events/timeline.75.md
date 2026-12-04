# timeline.75

- **Type:** Event
- **ID:** `timeline.75`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.75](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.75)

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

- Remember this as target *"this_country"*
- **Every Playable Country:**
  - **Add Timeline Event:**
    - Type: Timeline Galactic
    - Override Id: Timeline Galactic Community Resolution
    - Override Tooltip: Resolution Passed Galactic Event The Galactic Community has spoken. A new resolution reshapes interstellar law. Some celebrate, others seethe, but all must obey.
    - **Override Types:**
    - **Override Text:**
      - text:TIMELINE_EVENT_GALACTIC_COMMUNITY_RESOLUTION
    - **Override Texture:**
      - background:GFX_evt_galactic_senate
    - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

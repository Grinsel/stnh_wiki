# timeline.69

- **Type:** Event
- **ID:** `timeline.69`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.69](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.69)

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
- **Add Timeline Event:**
  - Type: Timeline Crisis
  - Override Id: Timeline Become The Crisis
  - Override Tooltip: Become the Crisis Crisis Event The galaxy is a darker place. \[EVENT_TARGET_0.GetName\] has forsaken all pretenses of diplomacy and declared itself the greatest threat to galactic existence. Their fleets gather, and spies whispers of a final, apocalyptic plan. No longer a mere empire, they are a Crisis.
  - **Override Types:**
    - country
  - **Override Text:**
    - text:TIMELINE_EVENT_BECOME_THE_CRISIS
  - **Override Texture:**
    - background:GFX_evt_crisis_declared
  - **Targets:**
    - event_target:this_country

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

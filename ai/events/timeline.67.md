# timeline.67

- **Type:** Event
- **ID:** `timeline.67`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.67](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.67)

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
  - Override Id: Timeline Unbidden
  - Override Tooltip: Unbidden Crisis Event A breach in the fabric of existence has unleashed an invasion of pure energy beings. They do not negotiate, nor do they relent. Consuming entire systems to fuel their endless expansion. Their anchors stabilize the rift, drawing more of their kind into our realm. The Unbidden have arrived.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_UNBIDDEN
  - **Override Texture:**
    - background:GFX_evt_dimensional_horror
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

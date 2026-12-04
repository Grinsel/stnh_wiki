# timeline.62

- **Type:** Event
- **ID:** `timeline.62`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.62](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.62)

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

- Has origin **Ocean Paradise**
- Country type is **Fail text**
- Has ascension perk **Hydrocentric**
- **Not:** Country flag *"ocean_paradise_hydrocentric"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ocean_paradise_hydrocentric"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Origin Specific
  - Override Id: Timeline Ocean Paradise Hydrocentric Ascension Perk
  - Override Tooltip: Mastered the Seas Origin Event With the power of Hydrocentric mastery, we have reshaped our homeworld, expanding its vast oceans beyond their natural limits. The tides now bow to our will, and soon, the rest of the galaxy will follow.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_OCEAN_PARADISE
  - **Override Texture:**
    - background:GFX_origin_ocean_paradise
  - **Targets:**

## Flags set by this event

`ocean_paradise_hydrocentric`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# timeline.60

- **Type:** Event
- **ID:** `timeline.60`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.60](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.60)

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

- Has origin **Teachers of the Shroud**
- Country type is **Fail text**
- **Not:** Country flag *"teachers_of_the_shroud_built_shroud_tunnel"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"teachers_of_the_shroud_built_shroud_tunnel"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Origin Specific
  - Override Id: Timeline Teachers Of The Shroud Built Shroud Tunnel
  - Override Tooltip: Shroud Tunnel Built Origin Event The veil between realities has been parted, and the first Shroud Tunnel now connects our realm to the unknown. Through this rift, distance and time collapse, granting passage where once there was only void. What mysteries or perils await beyond remain to be seen.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_SHROUDWALKER_APPRENTICE
  - **Override Texture:**
    - background:GFX_origin_shroudwalker_apprentice
  - **Targets:**

## Flags set by this event

`teachers_of_the_shroud_built_shroud_tunnel`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

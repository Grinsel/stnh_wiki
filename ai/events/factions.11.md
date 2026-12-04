# factions.11

- **Type:** Event
- **ID:** `factions.11`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.11](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `factions` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `faction_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Country type is **Fail text**
  - Country type is **Unaffected Race**
  - Country flag *"stnh_sleeping_giant"* is set
  - Country type is **Marauder Raiders**
  - Country type is **Enclave**
  - Country type is **Primitive** AND Current Awareness Level: Full
- **The source:**
  - Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_comms_timed"* (3600 days)
- **The source:**
  - Set country flag *"recent_comms_timed"* (3600 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

## Flags set by this event

`recent_comms_timed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

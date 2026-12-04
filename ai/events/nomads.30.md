# nomads.30

- **Type:** Event
- **ID:** `nomads.30`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.30](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Nomadic: **yes**
  - Is Star Seeker Empire: **yes**
- **The source:**
  - **None of the following:**
    - Star flag *"nomad_visited_system"* is set
    - *@fromfrom = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set variable *"visited_systems_nomad"* = 1
- **The source:**
  - Set star flag *"nomad_visited_system"* (3600 days)

## Flags set by this event

`nomad_visited_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

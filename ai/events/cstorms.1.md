# cstorms.1

- **Type:** Event
- **ID:** `cstorms.1`
- **Listed in:** [Events > cstorms](https://www.stnewhorizons.org/ai/events/groups/cstorms.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.1](https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `cstorms` (faction: generic, category: anomaly, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `cosmic_storms_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Num Cosmic Storms Encountered: fewer than 1
- **The source:**
  - **None of the following:**
    - Has Storm Flag: First Storm Met By
    - *@root = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Storm Flag: First Storm Met By
  - *@root = true*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_storm_encountered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

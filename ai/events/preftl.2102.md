# preftl.2102

- **Type:** Event
- **ID:** `preftl.2102`
- **Listed in:** [Events > preftl](groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2102](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2102)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Situation Progress: at least 15
- Current Situation Approach: Prevent Singularity

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [preftl.2110](preftl.2110.md)

---

[Events index](index.md) | [All areas](../index.md)

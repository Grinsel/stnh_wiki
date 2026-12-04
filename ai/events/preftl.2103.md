# preftl.2103

- **Type:** Event
- **ID:** `preftl.2103`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2103](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2103)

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

- Situation Progress: at least 20
- **Not:** Current Situation Approach: Prevent Singularity

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Current Situation Approach: Watch and Learn
- **Then do:**
  - Trigger event [preftl.2115](https://www.stnewhorizons.org/ai/events/preftl.2115.md)
- **If the following is true:**
  - Current Situation Approach: Promote Singularity
- **Then do:**
  - Trigger event [preftl.2120](https://www.stnewhorizons.org/ai/events/preftl.2120.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

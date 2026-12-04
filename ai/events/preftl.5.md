# preftl.5

- **Type:** Event
- **ID:** `preftl.5`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.5](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.5)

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

- **None of these:**
  - Has Situation Flag: Technological Breakthrough
  - Has Situation Flag: Technological Setback
  - Has Situation Flag: Technological Breakthrough Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Timed Situation Flag:**
  - Flag: Technological Breakthrough Cooldown
  - `days = 60`
- **Randomly choose one of:**
  - **90:**
  - **5:**
    - Trigger event [preftl.10](https://www.stnewhorizons.org/ai/events/preftl.10.md)
  - **5:**
    - Trigger event [preftl.15](https://www.stnewhorizons.org/ai/events/preftl.15.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

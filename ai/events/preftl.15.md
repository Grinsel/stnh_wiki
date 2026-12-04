# preftl.15

- **Type:** Event
- **ID:** `preftl.15`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.15](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.15)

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

- Situation Progress: at least 100
- **None of these:**
  - Has Situation Flag: Technological Breakthrough
  - Has Situation Flag: Technological Setback

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: Technological Setback
      - `months = 12`
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: Technological Setback
      - `months = 6`
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: Technological Setback
      - `months = 3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

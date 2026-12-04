# sth_start.41

- **Type:** Event
- **ID:** `sth_start.41`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.41](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"united_earth"* is set
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Set Council Position Title Male:**
    - Position Tag: Minister of Defense
    - Title: Head Of Starfleet Operations
  - **Set Council Position Title Female:**
    - Position Tag: Minister of Defense
    - Title: Head Of Starfleet Operations

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

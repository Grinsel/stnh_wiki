# Federation fail to Attend

- **Type:** Event
- **ID:** `STH_redemption.16`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.16](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Federation fail to Attend (text key `STH_redemption.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

It appears the Federation have failed to attend the arranged meeting with the Klingon Flagship, a rather baffling and cowardly act from Starfleet, which puts an end to our schemes in this area.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sela"* is set
  - Remember this as target *"sela"*
  - +100 Add Experience

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

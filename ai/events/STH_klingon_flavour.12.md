# STH_klingon_flavour.12

- **Type:** Event
- **ID:** `STH_klingon_flavour.12`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.12](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - Leader flag *"opera_worthy"* is set
  - Remove leader flag *"opera_worthy"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_performance.200

- **Type:** Event
- **ID:** `STH_performance.200`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.200](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Group:**
  - **If the following is true:**
    - **Any one of:**
      - **Not:** Can Think:
      - **The species:**
        - Species flag *"sth_species_robotic"* is set
  - **Then do:**
    - Set Pop Group Flag: Sth Pg Random Ethics Blocked
  - **Otherwise:**
    - Remove Pop Group Flag: Sth Pg Random Ethics Blocked

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

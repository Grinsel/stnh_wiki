# STH_performance.201

- **Type:** Event
- **ID:** `STH_performance.201`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.201](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.201)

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

- **Repeat while:**
  - `count = 30`
  - **Random Owned Pop Group:**
    - Remove Pop Group Flag: Sth Pg Random Ethics Ok
    - **If the following is true:**
      - Can Think: **yes**
      - **None of the following:**
        - **The species:**
          - Species flag *"sth_species_robotic"* is set
    - **Then do:**
      - Set Pop Group Flag: Sth Pg Random Ethics Ok

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

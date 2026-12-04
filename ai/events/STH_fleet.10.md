# STH_fleet.10

- **Type:** Event
- **ID:** `STH_fleet.10`
- **Listed in:** [Events > STH_fleet](https://www.stnewhorizons.org/ai/events/groups/sth-fleet.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fleet&selectedEvent=STH_fleet.10](https://www.stnewhorizons.org/events.html?namespace=STH_fleet&selectedEvent=STH_fleet.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fleet` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fleet_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Great House Country: **yes**
- Is at peace

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Count Controlled Fleet:**
    - Count: at least 4
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - Ship class is **Science Ship**
    - **The owner:**
      - Gain Alloys +120, Dilithium +20, Trellium-D +1, Magnesite +1
    - Delete Fleet: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_policy.37

- **Type:** Event
- **ID:** `STH_policy.37`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.37](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.37)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_policy_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - +375 Add Experience
    - **Set Timed Leader Flag:**
      - Flag: STH Policy 37 Leader
      - `days = 5`

## Flags set by this event

`STH_policy_37_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

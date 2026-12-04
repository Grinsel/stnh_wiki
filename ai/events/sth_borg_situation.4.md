# sth_borg_situation.4

- **Type:** Event
- **ID:** `sth_borg_situation.4`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.4](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Former Drone Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Pop Group:**
  - **Where:**
    - **None of these:**
      - Has trait **Assimilated**
      - Has trait **Partially Assimilated**
    - **Not:** Has Pop Group Flag: Assimilation Delay
  - **Partially Assimilate Pop 1:**
    - Assimilator: Root
  - **Set Timed Pop Group Flag:**
    - Flag: Assimilation Delay
    - `days = 3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

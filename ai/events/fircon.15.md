# fircon.15

- **Type:** Event
- **ID:** `fircon.15`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.15](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Has researched **Predatory Tactics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Depending on:**
  - Trigger: Has Cloaking Strength
  - **1:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **2:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **3:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **4:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **5:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **6:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **7:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **8:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **9:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **10:**
    - Apply modifier **"Predatory Tactics"** for -1 days
  - **Fail text:**
    - Apply modifier **"Predatory Tactics"** for -1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_cloaking_activated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

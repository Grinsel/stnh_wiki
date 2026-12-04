# STH_components.5000

- **Type:** Event
- **ID:** `STH_components.5000`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5000](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5000)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Has researched **Cloaking Offensive Tactics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Cloaking Active: **no**
- **Depending on:**
  - Trigger: Has Cloaking Strength
  - **1:**
    - Apply modifier **"Cloaking Combat Tactics I"** for 5 days
  - **2:**
    - Apply modifier **"Cloaking Combat Tactics II"** for 5 days
  - **3:**
    - Apply modifier **"Cloaking Combat Tactics III"** for 10 days
  - **4:**
    - Apply modifier **"Cloaking Combat Tactics IV"** for 10 days
  - **5:**
    - Apply modifier **"Cloaking Combat Tactics V"** for 15 days
  - **6:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 15 days
  - **7:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 15 days
  - **8:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 15 days
  - **9:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 20 days
  - **10:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 20 days
  - **Fail text:**
    - Apply modifier **"Cloaking Combat Tactics VI"** for 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_cloaking_deactivated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

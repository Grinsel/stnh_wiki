# STH_components.5001

- **Type:** Event
- **ID:** `STH_components.5001`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5001](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5001)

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

- Is Cloaked: **yes**
- **The owner:**
  - Has researched **Cloaking Combat Tactics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Depending on:**
  - Trigger: Has Cloaking Strength
  - **1:**
    - Apply modifier **"Cloaking Tactics I"** for -1 days
  - **2:**
    - Apply modifier **"Cloaking Tactics II"** for -1 days
  - **3:**
    - Apply modifier **"Cloaking Tactics III"** for -1 days
  - **4:**
    - Apply modifier **"Cloaking Tactics IV"** for -1 days
  - **5:**
    - Apply modifier **"Cloaking Tactics V"** for -1 days
  - **6:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days
  - **7:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days
  - **8:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days
  - **9:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days
  - **10:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days
  - **Fail text:**
    - Apply modifier **"Cloaking Tactics VI"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

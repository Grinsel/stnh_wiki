# STH_performance.11

- **Type:** Event
- **ID:** `STH_performance.11`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.11](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"sth_super_dilithium"* is set
- **The owner:**
  - Country flag *"sth_super_dilithium"* is set
- Ship class is **Colony Ship** OR Ship class is **Science Ship** OR Ship class is **Transport Ship** OR Ship class is **Construction Ship** OR Ship class is **Military Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Not:** Has active modifier **Super-Dilithium Drive Integration**
  - **Then do:**
    - Apply modifier **"Super-Dilithium Drive Integration"** for -1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_performance.406

- **Type:** Event
- **ID:** `STH_performance.406`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.406](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.406)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Group:**
  - **Where:**
    - **The species:**
      - Has trait **Assimilated**
    - **Not:** Has Pop Group Flag: Pop Group Upkeep Energy
  - Remove Pop Group Flag: Pop Group Upkeep Food
  - Remove Pop Group Flag: Pop Group Upkeep Minerals
  - Remove Pop Group Flag: Pop Group Upkeep Energy
  - Remove Pop Group Flag: Pop Group Upkeep Kwhite
  - Remove Pop Group Flag: Pop Group Upkeep Fluidic
  - Remove Pop Group Flag: Pop Group Upkeep Changeling
  - **If the following is true:**
    - **The species:**
      - Has trait **Assimilated**
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Energy

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

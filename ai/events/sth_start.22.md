# sth_start.22

- **Type:** Event
- **ID:** `sth_start.22`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.22](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Is Nomadic: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is a normal country
- **Then do:**
  - **For every owned planet:**
    - **Every Owned Pop Group:**
      - **Where:**
        - **Not:** Has Pop Group Flag: Init Spawn
      - Kill Single Pop: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

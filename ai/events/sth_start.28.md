# sth_start.28

- **Type:** Event
- **ID:** `sth_start.28`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.28](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.28)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.28 - Mining Stations Built"*
- **Every Planet Within Border:**
  - **Where:**
    - Has Deposit For: Mining Station
    - **Any one of:**
      - Has Minerals: Amount: more than 0
      - Has Energy Credits: Amount: more than 0
      - Has Dilithium: Amount: more than 0
      - Has Water-Ice: Amount: more than 0
      - Has Deuterium: Amount: more than 0
    - Is Colonizable: **no**
    - Has Mining Station: **no**
    - **Not:** Has Carrier Flag: Planet Edos
  - **Create Mining Station:**
    - Owner: ROOT

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

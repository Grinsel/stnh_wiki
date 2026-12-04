# sth_start.15

- **Type:** Event
- **ID:** `sth_start.15`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.15](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.16"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - **Set Planet Entity:**
    - Picture: Pc Earth
    - Entity: Continental Planet Earth Entity
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth Luna
  - **Set Planet Entity:**
    - Picture: Pc Sol Luna
    - Entity: Cold Barren Planet Luna Entity
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - **Set Planet Entity:**
    - Picture: Pc Cardassia
    - Entity: Desert Planet 01 Entity
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Romulus
  - **Set Planet Entity:**
    - Picture: Pc Romulus
    - Entity: Continental Planet 01 Entity
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Remus
  - **Set Planet Entity:**
    - Picture: Pc Remus
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Qunos
  - **Set Planet Entity:**
    - Picture: Pc Qonus

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

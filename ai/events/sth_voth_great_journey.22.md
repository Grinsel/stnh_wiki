# sth_voth_great_journey.22

- **Type:** Event
- **ID:** `sth_voth_great_journey.22`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.22](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.22)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Scope Type: Planet
- Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: converting unused static Voth City Ship body into asteroid"*
- **If the following is true:**
  - Is a colony
- **Then do:**
  - Remove All Buildings: **yes**
  - Remove All Districts: **yes**
  - Destroy Colony: **yes**
- Change Pc: Class D (Asteroid)
- **Randomly choose one of:**
  - **10:**
    - Rename to **"Hammond"**
  - **10:**
    - Rename to **"Tanarus Fragment"**
  - **10:**
    - Rename to **"Kelmor Rock"**
  - **10:**
    - Rename to **"Nareth Shard"**
  - **10:**
    - Rename to **"Dorus Minor"**
  - **10:**
    - Rename to **"Veklar Stone"**
  - **10:**
    - Rename to **"Hadros Remnant"**
  - **10:**
    - Rename to **"Saurian Drift"**
- **If the following is true:**
  - Has active modifier **The City Ship**
- **Then do:**
  - Remove modifier **"The City Ship"**
- **If the following is true:**
  - Has active modifier **Stripped World**
- **Then do:**
  - Remove modifier **"Stripped World"**
- -100 Add Planet Devastation
- Clear Deposits: **yes**
- Remove planet flag *"voth_city_ship"*
- Remove planet flag *"voth_starting_planets_added"*
- Remove planet flag *"capital_starting_districts_added"*
- Remove planet flag *"capital_starting_buildings_added"*
- Remove planet flag *"sth_auto_migrate_colony_too_new"*
- Remove planet flag *"homeworld"*
- Remove Carrier Flag: Voth City Ship
- Remove Carrier Flag: Voth Starting Planets Added
- Remove Carrier Flag: Capital Starting Districts Added
- Remove Carrier Flag: Capital Starting Buildings Added
- Remove Carrier Flag: Sth Auto Migrate Colony Too New
- Remove Carrier Flag: Homeworld

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

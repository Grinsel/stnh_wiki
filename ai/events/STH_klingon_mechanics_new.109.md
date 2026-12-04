# Transfer System

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.109`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.109](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Transfer System (text key `STH_klingon_mechanics_new.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Having transfered the planet of \[factionCountryTempNewPlanet.GetName\] to our loyal \[factionCountryTemp.GetName\] we now have the option to transfer the whole system to their control.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: FactionCountryTempNewPlanet
  - Remember this as target *"factionCountryTempNewPlanet"*

## Options (2)

1. It remains under our control.
2. Transfer the whole System.

## Option 1 of 2: It remains under our control.

Button text key: `STH_klingon_mechanics_new.109.a`

## Option 2 of 2: Transfer the whole System.

Button text key: `STH_klingon_mechanics_new.109.b`

### Effects

- **Target "factionCountryTempNewPlanet":**
  - **The star system:**
    - **Starbase:**
      - Transfer ownership to: Target "factionCountryTemp"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

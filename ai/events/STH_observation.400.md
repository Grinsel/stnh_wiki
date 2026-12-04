# Occupation Complete

- **Type:** Event
- **ID:** `STH_observation.400`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.400](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Occupation Complete (text key `STH_observation.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_observation_events.txt`

## Description

After infiltrating every facet of the ruling body on \[FromFromFrom.GetName\] and destroying some selective infrastructure, the operatives of the Obsidian Order have successfully convinced the provisional government of \[primitive_civ.GetName\] that allowing our troops to land to restore order and submitting themselves to the \[Root.GetName\] is in their best interests for a safe and stable future.

With our troops in position at every key juncture they will be now subject to our rule.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM -> The capital planet:**
  - **The owner:**
    - Remember this as target *"primitive_civ"*
    - **If the following is true:**
      - Species class is **REP**
      - **The root scope:**
        - Species class is **HUM**
    - **Then do:**
      - **The root scope:**
        - Set country flag *"reverse_v"*
  - Apply modifier **"Annexation Fever"** for 7300 days
  - **Random Owned Pop Group:**
    - Remember this as target *"prim_species"*
  - **Observation Outpost:**
    - Dismantle: **yes**
  - Transfer ownership to: ROOT
  - Remove All Armies: **yes**
  - **Create a new army:**
    - Name:
    - Owner: ROOT
    - Species: Owner Species
    - Type: Defense Army
  - Demolish: **Primitive Dwellings**
  - Demolish: **Stone Palaces**
  - Demolish: **Primitive Farms**
  - Demolish: **Basic Factories**
  - Demolish: **Regional Capitals**
  - Demolish: **Urban Dwellings**
  - Add district: **City**
  - Add district: **Agricultural District**
  - Add district: **Industrial District**
  - Add district: **Commercial District**
  - Build: **Administration Complex**
  - **Target "primitive civ":**
    - Destroy country: yes

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_observation.400.a`

## Flags set by this event

`reverse_v`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

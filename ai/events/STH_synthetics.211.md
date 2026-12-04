# Coppelius Colony Destroyed

- **Type:** Event
- **ID:** `STH_synthetics.211`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.211](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.211)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_synthetics.211.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - Set Graphical Culture: Generic 01
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Stone Age:**
      - Remove country flag *"stone_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_stone"*
    - **Bronze Age:**
      - Remove country flag *"bronze_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_bronze"*
    - **Iron Age:**
      - Remove country flag *"iron_age"*
      - **If the following is true:**
        - Country flag *"was_bronze"* is set
      - **Then do:**
        - **The root scope -> The owner:**
          - Set country flag *"uplifted_bronze"*
    - **Late Medieval Age:**
      - Remove country flag *"late_medieval_age"*
    - **Renaissance Age:**
      - Remove country flag *"renaissance_age"*
    - **Steam Age:**
      - Remove country flag *"steam_age"*
    - **Industrial Age:**
      - Remove country flag *"industrial_age"*
    - **Machine Age:**
      - Remove country flag *"machine_age"*
    - **Atomic Age:**
      - Remove country flag *"atomic_age"*
    - **Early Space Age:**
      - Remove country flag *"early_space_age"*
    - **Warp-capable Age:**
      - Remove country flag *"warpcapable_age"*
  - Stnh Achieve Ftl Effect: **yes**
  - Apply opinion modifier *"opinion_abandoned_insult"* towards The root scope -> The owner
  - Set Country Type: Fail text
  - Force Add Civic: Domestic Focus
  - Rename to **"The Android Coppelius Council"**
  - **For every owned planet:**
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
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Primitive Space Station**
  - **The fleet:**
    - Destroy Fleet: THIS
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "coppelius council"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "coppelius council"

## Triggered By (1)

Events that fire this event:

- [Zhat Vash Fleet Reaches Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.209.md) (`STH_synthetics.209`) - via option 2 "Abandon the attack."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Zhat Vash Fleet Reaches Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.209.md) (`STH_synthetics.209`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Zhat Vash Fleet Reaches Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.209.md) (`STH_synthetics.209`)
- depth 1: [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.211.md) (`STH_synthetics.211`) <- **this event**

## Flags set by this event

`uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

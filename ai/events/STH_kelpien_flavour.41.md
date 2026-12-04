# The Ba'ul High Council

- **Type:** Event
- **ID:** `STH_kelpien_flavour.41`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.41](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Ba'ul High Council (text key `STH_kelpien_flavour.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

The superior technology and firepower at the disposal of the Ba'ul have allowed them to come out of this civil war on top, and our actions prevented any potential chance the Kelpiens had of taking control of the planet. The Ba'ul seem uneasy with our presence so close to their homeworld and our orbital station and outpost have gone silent, it seems our actions during the civil war has not warmed them to our empire. The remaining Kelpien population have now been enslaved and defeated. We shall see what becomes of this new power in the quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"baul_high_council"* is set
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
  - Apply opinion modifier *"opinion_enlightened_us"* towards FROM
  - Set Country Type: Fail text
  - Set country flag *"sth_medium_country"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Primitive Space Station**
    - **The fleet:**
      - Destroy Fleet: THIS
  - **Change government:**
    - **Civics:**
      - Civic: Technological Revolution
      - Civic: Predator species in the Great Balance
    - Authority: Oligarchic
  - Rename to **"Ba'Ul High Council"**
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
  - **Target "baul high council":**
    - **Target "kelpianSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Baul High Council
        - Type: Slaves
- **Pick a random system:**
  - **Where:**
    - Star flag *"kelpien_homeworld"* is set
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "baul high council"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "baul high council"

## Options (1)

1. The Ba'ul High Council rule Kaminar.

## Option 1 of 1: The Ba'ul High Council rule Kaminar.

Button text key: `STH_kelpien_flavour.40.a`

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.20.md) (`STH_kelpien_flavour.20`) - via option 2 "Open a channel to the planet.", option 4 "Contact the planet.", option 6 "Hail the surface."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`)
- depth 14: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`)
- depth 15: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`)
- depth 16: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`)
- depth 17: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`)
- depth 18: [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`)
- depth 19: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`)
- depth 20: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.20.md) (`STH_kelpien_flavour.20`)
- depth 21: [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) (`STH_kelpien_flavour.41`) <- **this event**

## Flags set by this event

`sth_medium_country`, `uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

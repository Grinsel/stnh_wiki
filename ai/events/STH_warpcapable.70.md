# Invasion of \[FROMFROM.GetName\] Complete

- **Type:** Event
- **ID:** `STH_warpcapable.70`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.70](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Invasion of \[FROMFROM.GetName\] Complete (text key `STH_warpcapable.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Our invasion of \[FROMFROM.GetName\] has been successful and we have defeated the \[From.GetName\] defense forces. Our armies now control the planet.

We should now decide what to do with \[FROMFROM.GetName\].

## Trigger Conditions

The event can only fire if:

- Has policy: *"appropriation_allowed"* OR Has **Gestalt Consciousness** ethic OR Has policy: *"interference_aggressive"*
- **FROM:**
  - Is a primitive civilization

## Options (2)

1. Rule the planet.
2. Occupy the planet.

## Option 1 of 2: Rule the planet.

Button text key: `STH_warpcapable.70.a`

### Effects

- **FROMFROM:**
  - Transfer ownership to: ROOT
  - Apply modifier **"Occupation"** for 3600 days
  - ***Behind the scenes:***
    - **Carrier Event:**
      - Id: Action.42
      - `days = 3`
  - **Random Fleet In Orbit:**
    - **Where:**
      - Is owned by From
      - Ship class is **Transport Ship**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship class is **Transport Ship**
      - Destroy Ship: THIS

## Option 2 of 2: Occupy the planet.

Button text key: `STH_warpcapable.70.b`

### Effects

- **FROM:**
  - Remember this as target *"primitive_country"*
  - **The star system:**
    - **If the following is true:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "primitive country"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "primitive country"
  - Establish Communications No Message: Root
  - Set Starting Resources: **yes**
  - **If the following is true:**
    - Country flag *"denobulan_unity"* is set
  - **Then do:**
    - Set Graphical Culture: Denobulan 01
  - **Otherwise, if:**
    - Country flag *"gorn_empire"* is set
  - **Then do:**
    - Set Graphical Culture: Gorn 01
  - **Otherwise, if:**
    - Country flag *"kazon_sects"* is set
  - **Then do:**
    - Set Graphical Culture: Kazon 01
  - **Otherwise, if:**
    - Country flag *"garidian_republic"* is set
  - **Then do:**
    - Set Graphical Culture: Romulan
  - **Otherwise, if:**
    - Country flag *"xindi_council"* is set
  - **Then do:**
    - Set Graphical Culture: Xindi 01
  - **Otherwise, if:**
    - Country flag *"hazari_tuatara"* is set
  - **Then do:**
    - Set Graphical Culture: Hazari 01
  - **Otherwise, if:**
    - Country flag *"bajoran_republic"* is set
  - **Then do:**
    - Set Graphical Culture: Bajoran 01
  - **Otherwise, if:**
    - Country flag *"caitian_union"* is set
  - **Then do:**
    - Set Graphical Culture: Caitian 01
  - **Otherwise, if:**
    - Country flag *"bolian_league"* is set
  - **Then do:**
    - Set Graphical Culture: Bolian 01
  - **Otherwise, if:**
    - Country flag *"delta_empire"* is set
  - **Then do:**
    - Set Graphical Culture: Delta 01
  - **Otherwise, if:**
    - Country flag *"miradorn_alliance"* is set
  - **Then do:**
    - Set Graphical Culture: Miradorn 01
  - **Otherwise:**
    - **Randomly choose one of:**
      - **10:**
        - Set Graphical Culture: Generic 01
      - **10:**
        - Set Graphical Culture: Generic 02
      - **10:**
        - Set Graphical Culture: Generic 03
      - **10:**
        - Set Graphical Culture: Generic 04
      - **10:**
        - Set Graphical Culture: Generic 05
      - **10:**
        - Set Graphical Culture: Generic 06
      - **10:**
        - Set Graphical Culture: Generic 07
      - **10:**
        - Set Graphical Culture: Generic 08
      - **10:**
        - Set Graphical Culture: Toxoid 01
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Stone Age:**
      - Remove country flag *"stone_age"*
      - **The root scope:**
        - Set country flag *"uplifted_stone"*
    - **Bronze Age:**
      - Remove country flag *"bronze_age"*
      - **The root scope:**
        - Set country flag *"uplifted_bronze"*
    - **Iron Age:**
      - Remove country flag *"iron_age"*
      - **If the following is true:**
        - Country flag *"was_bronze"* is set
      - **Then do:**
        - **The root scope:**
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
  - Set Country Type: Fail text
  - **Set Subject Of:**
    - Who: Root
    - Preset: Annexation
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Primitive Space Station**
    - **The fleet:**
      - Destroy Fleet: THIS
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
  - Apply opinion modifier *"opinion_world_occupied"* towards ROOT
  - **Add Casus Belli:**
    - Type: Cb Occupation Subject
    - Who: ROOT
    - `days = 3600`
- **FROMFROM:**
  - Apply modifier **"Occupation"** for 3600 days
  - ***Behind the scenes:***
    - **Carrier Event:**
      - Id: Action.42
      - `days = 3`

### Flags set

`uplifted_bronze`, `uplifted_stone`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Flags set by this event

`uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

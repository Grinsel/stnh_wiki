# Planet now under our control

- **Type:** Event
- **ID:** `STH_observation.700`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.700](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.700)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Planet now under our control (text key `STH_observation.700.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_observation_events.txt`

## Description

Our Generals confirm that the planet \[From.GetName\] is now under our control, their primitive armies stood no chance against the forces of \[Root.GetName\]. The primitive \[From.Owner.GetName\] is no more!

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM -> The capital planet:**
  - **Observation Outpost Owner:**
    - Set country flag *"recent_conquer_timed"* (7200 days)
  - **Observation Outpost:**
    - Dismantle: **yes**
  - **The owner:**
    - Remember this as target *"primitive_country"*
  - **The star system:**
    - **If the following is true:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "root"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: The root scope
  - **Target "primitive country":**
    - Set Graphical Culture: Generic 01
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
    - Apply opinion modifier *"opinion_outraged"* towards The root scope
    - Set Country Type: Fail text
    - **Pick a random owned ship:**
      - **Where:**
        - Ship size is **Primitive Space Station**
      - **The fleet:**
        - Destroy Fleet: THIS
    - Remove All Armies: **yes**
    - **Create a new army:**
      - Name:
      - Owner: ROOT
      - Species: Owner Species
      - Type: Defense Army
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

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_observation.700.a`

## Flags set by this event

`recent_conquer_timed`, `uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

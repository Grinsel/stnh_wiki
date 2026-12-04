# Serious Ketracel White Shortages

- **Type:** Event
- **ID:** `STH_dominion_flavour.6050`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6050](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6050)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Serious Ketracel White Shortages (text key `STH_dominion_flavour.6050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ketracel_deficit` ([image](https://www.stnewhorizons.org/pictures/ketracel_deficit.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Ketracel White shortages befalling The Dominon are becoming increasingly problematic. It is clear that we will have to take decisive action, otherwise the shortages will result in complete loss of control over our Jem'Hadar forces within a matter of months.

## Options (7)

1. Halt Jem'Hadar Production.
2. Shut down Combat Arenas.
3. Overtax our Sodium supplies.
4. Sacrifice our Assault Armies.
5. Sacrifice our Jem'Hadar Shock Troops.
6. Sacrifice our Jem'Hadar Shrouded Troops.
7. We shall trust in the Founders.

## Option 1 of 7: Halt Jem'Hadar Production.

Button text key: `STH_dominion_flavour.6050.a`

### Effects

- **The owner:**
  - *Putting a five year freeze on the production of new Jem'Hadar soldiers should allow us to recuperate and rebuild our stocks of Ketracel White.*
  - Set country flag *"jemhadar_build_freeze"* (1800 days)
  - ***Behind the scenes:***
    - **For every owned planet:**
      - **Where:**
        - Has Active Building: Cloning Facility
      - **The owner:**
        - Small Fixed Ketracel White Reward: **yes**

### Flags set

`jemhadar_build_freeze`

## Option 2 of 7: Shut down Combat Arenas.

Button text key: `STH_dominion_flavour.6050.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Buildings: \[object Object\],\[object Object\],\[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
owner = {
    num_buildings = {
        type = building_holodeck_1_jemhadar
        disabled = no
        value > 0
    }
}
```

### Effects

- **The owner:**
  - *Shutting down the combat arenas will prevent the Jem'Hadar burning through their supply of white as fast.*
  - Medium Fixed Ketracel White Reward: **yes**
  - Large Fixed Ketracel White Reward: **yes**
  - Large Plus Fixed Ketracel White Reward: **yes**
  - Huge Fixed Ketracel White Reward: **yes**
  - ***Behind the scenes:***
    - **For every owned planet:**
      - **Where:**
        - Has Active Building: Jem'Hadar Training Arena OR Has Active Building: Jem'Hadar Gladiatorium OR Has Active Building: Dominion Proving Grounds OR Has Active Building: The Final Crucible
      - **Repeat while:**
        - **Where:**
          - Has Active Building: Jem'Hadar Training Arena OR Has Active Building: Jem'Hadar Gladiatorium OR Has Active Building: Dominion Proving Grounds OR Has Active Building: The Final Crucible
        - Ruin Building: Jem'Hadar Training Arena
        - Ruin Building: Jem'Hadar Gladiatorium
        - Ruin Building: Dominion Proving Grounds
        - Ruin Building: The Final Crucible

## Option 3 of 7: Overtax our Sodium supplies.

Button text key: `STH_dominion_flavour.6050.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned planet where:**
    - Has deposit **Sodium Sediment**

### Effects

- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - Has deposit **Sodium Sediment**
    - **The owner:**
      - Massive Fixed Ketracel White Reward: **yes**
    - Remove deposit: **Sodium Sediment**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 7: Sacrifice our Assault Armies.

Button text key: `STH_dominion_flavour.6050.d`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any Owned Army:**
    - Army Type: Assault Army

### Effects

- **The owner:**
  - **Every Owned Army:**
    - **Where:**
      - Army Type: Assault Army
    - **The owner:**
      - Massive Fixed Ketracel White Reward: **yes**

## Option 5 of 7: Sacrifice our Jem'Hadar Shock Troops.

Button text key: `STH_dominion_flavour.6050.e`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any Owned Army:**
    - Army Type: Jem'Hadar Shock Troops

### Effects

- **The owner:**
  - **Every Owned Army:**
    - **Where:**
      - Army Type: Jem'Hadar Shock Troops
    - **The owner:**
      - Colossal Fixed Ketracel White Reward: **yes**

## Option 6 of 7: Sacrifice our Jem'Hadar Shrouded Troops.

Button text key: `STH_dominion_flavour.6050.f`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any Owned Army:**
    - Army Type: Jem'Hadar Shroud Troopers

### Effects

- **The owner:**
  - **Every Owned Army:**
    - **Where:**
      - Army Type: Jem'Hadar Shroud Troopers
    - **The owner:**
      - Epic Fixed Ketracel White Reward: **yes**

## Option 7 of 7: We shall trust in the Founders.

Button text key: `STH_dominion_flavour.6050.z`

## Flags set by this event

`jemhadar_build_freeze`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

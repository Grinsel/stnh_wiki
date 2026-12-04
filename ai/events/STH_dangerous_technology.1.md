# Omega Molecule

- **Type:** Event
- **ID:** `STH_dangerous_technology.1`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.1](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Omega Molecule (text key `STH_dangerous_technology.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:OmegaFacilityDisaster`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

An outpost within the \[OmegaFacilityDisaster.GetName\] has reported instability with the recently discovered Omega particle, and so far all attempts to safely shut down the reactor have failed.

With only minutes to spare before the facility undergoes a catastrophe, what are your orders?

## Trigger Conditions

The event can only fire if:

- Years passed: more than 1
- Is a normal country
- Is player-controlled
- Has Normal Events: **yes**
- Last Increased Tech: Omega Molecule

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Inside Border: ROOT
    - starbase exists
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
  - Remember this as target *"OmegaFacilityDisaster"*
- Set country flag *"omega_disaster_started"*

## Options (2)

1. Save the data!
2. Evacuate as many as possible!

## Option 1 of 2: Save the data!

Button text key: `STH_dangerous_technology.1.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
- ***Behind the scenes:***
  - **Target "OmegaFacilityDisaster":**
    - **Starbase:**
      - **The fleet:**
        - Delete Fleet: This
    - **Every System Planet:**
      - **Where:**
        - Is Star: **no**
      - Change Pc: Class D (Geomorteus)
    - **Create Ambient Object:**
      - Type: Purple Dust Cloud Object Large
      - Location: Event Target:OmegaFacilityDisaster
    - Set star flag *"Omegadisasterlocation"*
  - **Begin event chain:**
    - Event Chain: Omega Destruction Chain
    - **Target:** THIS
  - **Create a point of interest:**
    - Id: Omega Destruction 1
    - Name: Omega Investigation
    - Desc: An investigation into the Omega explosion is warranted. The system is marked on your map.
    - Event Chain: Omega Destruction Chain
    - Location: Event Target:OmegaFacilityDisaster

### Flags set

`Omegadisasterlocation`

## Option 2 of 2: Evacuate as many as possible!

Button text key: `STH_dangerous_technology.1.b`

### Effects

- **The owner:**
  - Small Fixed Crew Reward: **yes**
- ***Behind the scenes:***
  - **Target "OmegaFacilityDisaster":**
    - **Starbase:**
      - **The fleet:**
        - Delete Fleet: This
    - **Every System Planet:**
      - **Where:**
        - Is Star: **no**
      - Change Pc: Class D (Geomorteus)
    - **Create Ambient Object:**
      - Type: Purple Dust Cloud Object Large
      - Location: Event Target:OmegaFacilityDisaster
    - Set star flag *"Omegadisasterlocation"*
  - **Begin event chain:**
    - Event Chain: Omega Destruction Chain
    - **Target:** THIS
  - **Create a point of interest:**
    - Id: Omega Destruction 1
    - Name: Omega Investigation
    - Desc: An investigation into the Omega explosion is warranted. The system is marked on your map.
    - Event Chain: Omega Destruction Chain
    - Location: Event Target:OmegaFacilityDisaster

### Flags set

`Omegadisasterlocation`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `omega_destruction_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_omegaUnstable`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (1):** [Omega Investigation](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.2.md) (`STH_dangerous_technology.2`)

## Flags set by this event

`omega_disaster_started`, `Omegadisasterlocation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

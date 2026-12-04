# Omega Investigation

- **Type:** Event
- **ID:** `STH_dangerous_technology.2`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.2](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Omega Investigation (text key `STH_dangerous_technology.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

Upon entering the system, sensors detect that the local space has suffered a massive subspace disturbance, rendering all warp travel within the system inert and every planet barren.

As the \[Root.GetName\] draws closer to the site of the facility, readings are detected that show the Omega molecule was definitely the source of this catastrophe. Theoretically, whilst we might now be able to learn the lesson and stabilise Omega from this one disaster, there is always the inherent risk that another catastrophe could occur in future.

Will we risk the quadrant to satisfy our curiosity, or is it arrogant and irresponsible? The final frontier has some boundaries that shouldn't be crossed, and we are looking at one.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"Omegadisasterlocation"* is set
- The owner exists
- **The owner:**
  - Country flag *"omega_disaster_started"* is set

## Options (2)

1. It is too dangerous, we will not utilise Omega.
2. It is worth the risk.

## Option 1 of 2: It is too dangerous, we will not utilise Omega.

Button text key: `STH_dangerous_technology.2.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"omega_disaster_banned"*
  - **The owner:**
    - Remove country flag *"omega_disaster_started"*

### Flags set

`omega_disaster_banned`

## Option 2 of 2: It is worth the risk.

Button text key: `STH_dangerous_technology.2.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"omega_disaster_allowed"*
  - **The owner:**
    - Remove country flag *"omega_disaster_started"*

### Flags set

`omega_disaster_allowed`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Remove Point Of Interest: Omega Destruction 1
    - End event chain: *"omega_destruction_chain"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `omega_destruction_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_omegaUnstable`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (1):** [Omega Molecule](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.1.md) (`STH_dangerous_technology.1`)

## Flags set by this event

`omega_disaster_allowed`, `omega_disaster_banned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

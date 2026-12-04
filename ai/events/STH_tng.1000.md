# Technology Specialisation

- **Type:** Event
- **ID:** `STH_tng.1000`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.1000](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Technology Specialisation (text key `STH_tng.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

Certain technologies require specialisation and branching paths to advance further in that area of research.

Moving forward into new technological eras requires a selection of these technologies for human and AI players, once a decision has been made you are bound to that path for this playthrough as you would be in a regular STNH playthrough so pick carefully.

Dev Note: You must select all specialisations before progressing to the next screen.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (23)

1. High Energy Impulse Thrusters
2. Low Temperature Thrusters
3. Exploration Warp Core
4. Military Warp Core
5. Covariant Shields
6. Regenerative Shields
7. Light Hull Construction
8. Armoured Hull Construction
9. Reinforced Hull Construction
10. Reinforced Hull Construction
11. Phased Plasma Torpedo
12. Enriched Plasma Torpedo
13. Phased Plasma Torpedo
14. Enriched Plasma Torpedo
15. Phaser Specialisation - UFP/Cardassians.
16. Phaser Specialisation (Non UFP/Cardassians) - Coherent.
17. Phaser Specialisation (Non UFP/Cardassians) - Coherent.
18. Warp Age Weapons - Beam.
19. Warp Age Weapons - Cannon.
20. Warp Age Weapons - Cannon.
21. Warp Age Weapons - Cannon.
22. Warp Age Weapons - Cannon.
23. Continue.

## Option 1 of 23: High Energy Impulse Thrusters

Button text key: `STH_technology.1012.a`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_thrusters_picked"* is set
  - Has researched **High-Gain Impulse Thruster**
  - Has researched **Anti-Gravity Assisted Impulse Drive**
  - Has researched **Avidyne Impulse**
  - Has researched **Improved Impulse Manifold**

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

### Effects

- **Give Technology:**
  - Tech: High-Gain Impulse Thruster
- **Give Technology:**
  - Tech: Anti-Gravity Assisted Impulse Drive
- **Give Technology:**
  - Tech: Avidyne Impulse
- **Give Technology:**
  - Tech: Improved Impulse Manifold
- Set country flag *"tng_era_thrusters_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_thrusters_picked`

## Option 2 of 23: Low Temperature Thrusters

Button text key: `STH_technology.1012.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_thrusters_picked"* is set
  - Has researched **Low Temperature Thruster**
  - Has researched **Sub-Impulse Paralithium Thruster**
  - Has researched **Low Temperature RCS Thruster**
  - Has researched **Cooled Impulse Capacitance Cell**

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

### Effects

- **Give Technology:**
  - Tech: Low Temperature Thruster
- **Give Technology:**
  - Tech: Sub-Impulse Paralithium Thruster
- **Give Technology:**
  - Tech: Low Temperature RCS Thruster
- **Give Technology:**
  - Tech: Cooled Impulse Capacitance Cell
- Set country flag *"tng_era_thrusters_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_thrusters_picked`

## Option 3 of 23: Exploration Warp Core

Button text key: `STH_technology.1000.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_warp_picked"* is set

### Effects

- **For every country:**
  - **Where:**
    - Uses Warp Cores: **yes**
  - **Give Technology:**
    - Tech: Main-Stage Flux-Chiller
- Set country flag *"tng_era_warp_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_warp_picked`

## Option 4 of 23: Military Warp Core

Button text key: `STH_technology.1000.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_warp_picked"* is set
  - Has researched **Dedicated Dilithium Crystal Circuit**

### Shows if

The option is only shown if:

- Uses Warp Cores: **yes**

### Effects

- **Give Technology:**
  - Tech: Dedicated Dilithium Crystal Circuit
- Set country flag *"tng_era_warp_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_warp_picked`

## Option 5 of 23: Covariant Shields

Button text key: `STH_technology.1001.a`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_shields_picked"* is set
  - Has researched **Covariant Shielding**
  - Has researched **Refractive Shielding**
  - Has researched **Covariant Pulse Shield Generator**

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

### Effects

- **Give Technology:**
  - Tech: Covariant Shielding
- **Give Technology:**
  - Tech: Refractive Shielding
- **Give Technology:**
  - Tech: Covariant Pulse Shield Generator
- Set country flag *"tng_era_shields_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_shields_picked`

## Option 6 of 23: Regenerative Shields

Button text key: `STH_technology.1001.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_shields_picked"* is set
  - Has researched **Regenerative Shielding**
  - Has researched **Hyper-Phasic Shielding**
  - Has researched **Auto-Regenerative Shield Emitter**

### Effects

- **Give Technology:**
  - Tech: Regenerative Shielding
- **Give Technology:**
  - Tech: Hyper-Phasic Shielding
- **Give Technology:**
  - Tech: Auto-Regenerative Shield Emitter
- Set country flag *"tng_era_shields_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_shields_picked`

## Option 7 of 23: Light Hull Construction

Button text key: `STH_technology.1011.a`

### Requires

The option can only be picked if:

- **Not:** Has researched **Light Hull Construction**

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

### Effects

- **Give Technology:**
  - Tech: Light Hull Construction
- Set country flag *"tng_era_hull_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_hull_picked`

## Option 8 of 23: Armoured Hull Construction

Button text key: `STH_technology.1011.b`

### Requires

The option can only be picked if:

- **Not:** Has researched **Armored Hull Construction**

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

### Effects

- **Give Technology:**
  - Tech: Armored Hull Construction
- Set country flag *"tng_era_hull_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_hull_picked`

## Option 9 of 23: Reinforced Hull Construction

Button text key: `STH_technology.1011.c`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_hull_picked"* is set

### Effects

- **Every Playable Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"the_borg_collective"* is set
      - Country flag *"undine_vanguard"* is set
  - ***Behind the scenes:***
    - **Give Technology:**
      - Tech: Reinforced Hull Construction
- Set country flag *"tng_era_hull_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_hull_picked`

## Option 10 of 23: Reinforced Hull Construction

Button text key: `STH_technology.1011.c`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_hull_picked"* is set

### Effects

- **Every Playable Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"the_borg_collective"* is set
      - Country flag *"undine_vanguard"* is set
  - ***Behind the scenes:***
    - **Give Technology:**
      - Tech: Modular Hull Construction
- Set country flag *"tng_era_hull_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_hull_picked`

## Option 11 of 23: Phased Plasma Torpedo

Button text key: `STH_technology.1018.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_plasma_torps_picked"* is set

### Effects

- **Every Playable Country:**
  - **Where:**
    - Uses Plasma Torpedo: **yes**
    - Is Playable Borg Country: **yes**
  - ***Behind the scenes:***
    - **Give Technology:**
      - Tech: Phased Plasma Torpedo
- Set country flag *"tng_era_plasma_torps_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_plasma_torps_picked`

## Option 12 of 23: Enriched Plasma Torpedo

Button text key: `STH_technology.1018.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_plasma_torps_picked"* is set

### Effects

- **Every Playable Country:**
  - **Where:**
    - Uses Plasma Torpedo: **yes**
    - Is Playable Borg Country: **yes**
  - ***Behind the scenes:***
    - **Give Technology:**
      - Tech: Enriched Plasma Torpedo
- Set country flag *"tng_era_plasma_torps_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_plasma_torps_picked`

## Option 13 of 23: Phased Plasma Torpedo

Button text key: `STH_technology.1018.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tng_era_borg_plasma_torps_picked"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Give Technology:**
    - Tech: Phased Plasma Torpedo
- Set country flag *"tng_era_borg_plasma_torps_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_borg_plasma_torps_picked`

## Option 14 of 23: Enriched Plasma Torpedo

Button text key: `STH_technology.1018.b`

### Requires

The option can only be picked if:

- **Not:** Has researched **Enriched Plasma Torpedo**

### Shows if

The option is only shown if:

- Country flag *"the_borg_collective"* is set

### Effects

- **Give Technology:**
  - Tech: Enriched Plasma Torpedo
- Set country flag *"tng_era_borg_plasma_torps_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_borg_plasma_torps_picked`

## Option 15 of 23: Phaser Specialisation - UFP/Cardassians.

Button text key: `STH_tng.1000.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_unique_phasers_picked"* is set
  - Has researched **Modulated Phaser Weaponry**

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"cardassian_union"* is set

### Effects

- **Give Technology:**
  - Tech: Modulated Phaser Weaponry
- Set country flag *"tng_era_unique_phasers_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_unique_phasers_picked`

## Option 16 of 23: Phaser Specialisation (Non UFP/Cardassians) - Coherent.

Button text key: `STH_tng.1000.c`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"tng_era_generic_phasers_picked"* is set
  - Has researched **Tunneling Phaser Weaponry**

### Shows if

The option is only shown if:

- Uses Phaser Weapons: **yes**
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"cardassian_union"* is set

### Effects

- **Give Technology:**
  - Tech: Tunneling Phaser Weaponry
- Set country flag *"tng_era_generic_phasers_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_generic_phasers_picked`

## Option 17 of 23: Phaser Specialisation (Non UFP/Cardassians) - Coherent.

Button text key: `STH_tng.1000.d`

### Requires

The option can only be picked if:

- **Not:** Has researched **Multiphased Phaser Weaponry**

### Shows if

The option is only shown if:

- Uses Phaser Weapons: **yes**
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"cardassian_union"* is set

### Effects

- **Give Technology:**
  - Tech: Multiphased Phaser Weaponry
- Set country flag *"tng_era_generic_phasers_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_generic_phasers_picked`

## Option 18 of 23: Warp Age Weapons - Beam.

Button text key: `STH_tng.1000.e`

### Requires

The option can only be picked if:

- **Not:** Has researched **Beam Weapons Superiority**

### Shows if

The option is only shown if:

- Use Weapon Beam: **yes**

### Effects

- **Give Technology:**
  - Tech: Beam Weapons Superiority
- Set country flag *"tng_era_generic_weapons_beam_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_generic_weapons_beam_picked`

## Option 19 of 23: Warp Age Weapons - Cannon.

Button text key: `STH_tng.1000.f`

### Requires

The option can only be picked if:

- **Not:** Has researched **Cannon Weapons Superiority**

### Shows if

The option is only shown if:

- Use Weapon Cannon: **yes**

### Effects

- **Give Technology:**
  - Tech: Cannon Weapons Superiority
- Set country flag *"tng_era_generic_weapons_cannon_picked"*
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

### Flags set

`tng_era_generic_weapons_cannon_picked`

## Option 20 of 23: Warp Age Weapons - Cannon.

Button text key: `STH_tng.1000.f`

### Requires

The option can only be picked if:

- **Not:** Has researched **Shield Damage Specialisation**

### Effects

- **Give Technology:**
  - Tech: Shield Damage Specialisation
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

## Option 21 of 23: Warp Age Weapons - Cannon.

Button text key: `STH_tng.1000.f`

### Requires

The option can only be picked if:

- **Not:** Has researched **Hull Damage Specialisation**

### Effects

- **Give Technology:**
  - Tech: Hull Damage Specialisation
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

## Option 22 of 23: Warp Age Weapons - Cannon.

Button text key: `STH_tng.1000.f`

### Requires

The option can only be picked if:

- **Not:** Has researched **Armor Damage Specialisation**

### Effects

- **Give Technology:**
  - Tech: Armor Damage Specialisation
- Trigger event [STH_tng.1000](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md)

### Triggers events

- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`)

## Option 23 of 23: Continue.

Button text key: `STH_tng.1000.z`

### Effects

- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Triggered By (2)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 38 "Unlock Pre-TNG Techs."
- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`) - via option 1 "High Energy Impulse Thrusters", option 2 "Low Temperature Thrusters", option 3 "Exploration Warp Core", option 4 "Military Warp Core", option 5 "Covariant Shields", option 6 "Regenerative Shields", option 7 "Light Hull Construction", option 8 "Armoured Hull Construction", option 9 "Reinforced Hull Construction", option 10 "Reinforced Hull Construction", option 11 "Phased Plasma Torpedo", option 12 "Enriched Plasma Torpedo", option 13 "Phased Plasma Torpedo", option 14 "Enriched Plasma Torpedo", option 15 "Phaser Specialisation - UFP/Cardassians.", option 16 "Phaser Specialisation (Non UFP/Cardassians) - Coherent.", option 17 "Phaser Specialisation (Non UFP/Cardassians) - Coherent.", option 18 "Warp Age Weapons - Beam.", option 19 "Warp Age Weapons - Cannon.", option 20 "Warp Age Weapons - Cannon.", option 21 "Warp Age Weapons - Cannon.", option 22 "Warp Age Weapons - Cannon."

## Triggers (2)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 23
- [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14, option 15, option 16, option 17, option 18, option 19, option 20, option 21, option 22

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [Technology Specialisation](https://www.stnewhorizons.org/ai/events/STH_tng.1000.md) (`STH_tng.1000`) <- **this event**

## Flags set by this event

`tng_era_borg_plasma_torps_picked`, `tng_era_generic_phasers_picked`, `tng_era_generic_weapons_beam_picked`, `tng_era_generic_weapons_cannon_picked`, `tng_era_hull_picked`, `tng_era_plasma_torps_picked`, `tng_era_shields_picked`, `tng_era_thrusters_picked`, `tng_era_unique_phasers_picked`, `tng_era_warp_picked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

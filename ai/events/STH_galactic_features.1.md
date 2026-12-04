# Strange Readings

- **Type:** Event
- **ID:** `STH_galactic_features.1`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Strange Readings (text key `STH_galactic_features.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:doomsdayMachinePlanet`
- **Picture:** `sth_GFX_evt_doomsday_1` ([image](https://www.stnewhorizons.org/pictures/doomsday1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Sensors have detected a vessel of unknown configuration entering orbit around the planet \[doomsdayMachinePlanet.GetName\], in the \[doomsdayMachineSystem.GetName\] system.

\[Root.GetName\] strategists are urging the dispatch of a starship to investigate.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Not:** Global flag *"doomsday_machine"* is set
- **Not:** Country flag *"the_borg_collective"* is set
- **Not:** Country flag *"undine_vanguard"* is set
- Is player-controlled
- Is Tng Era: **no**
- Original Series Era: OR Wrath Of Khan Era:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"doomsday_machine"*
- **Pick a random system:**
  - **Where:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the capital world
    - **Any System Planet:**
      - **None of these:**
        - The owner exists
        - Planet class is **Class D (Asteroid)**
        - Planet class is **Broken Planet**
        - Is Star: **yes**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 25
      - Max Distance: at most 75
  - Remember this globally as target *"doomsdayMachineSystem"*
  - **Random System Planet:**
    - **Where:**
      - **None of these:**
        - The owner exists
        - Planet class is **Class D (Asteroid)**
        - Planet class is **Broken Planet**
        - Is Star: **yes**
    - Remember this globally as target *"doomsdayMachinePlanet"*
    - Create Doomsday Country: **yes**
    - **Target "doomsday country":**
      - **Create a new fleet:**
        - **Settings:**
          - Spawn Debris: **no**
          - Is Boss: **yes**
        - Name: Alien Vessel
        - **Effect:**
          - Transfer ownership to: Target "doomsday country"
          - **Create a new ship:**
            - Name:
            - Design: Doomsday Machine
          - Set Location: Event Target:DoomsdayMachinePlanet
          - Set Fleet Stance: Aggressive
          - Set Aggro Range Measure From: Self
          - +400 Set Aggro Range
      - Trigger event [STH_galactic_features.3](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) after 5 days
- **For every country:**
  - **Where:**
    - **For any owned planet where:**
      - **Distance:**
        - Source: Event Target:DoomsdayMachinePlanet
        - Max Distance: at most 100
    - **Not:** Is the same as Root
  - Trigger event [STH_galactic_features.2](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.1.a`

### Effects

- ***Behind the scenes:***

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md) (`STH_galactic_features.2`) - from the event's own effects (not a specific option)
- [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`) <- **this event**
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md) (`STH_galactic_features.2`)
- depth 1: [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`)
- depth 2: [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md)

## Flags set by this event

`doomsday_machine`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

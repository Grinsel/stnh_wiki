# Zhat Vash Fleet Reaches Coppelius

- **Type:** Event
- **ID:** `STH_synthetics.209`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.209](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.209)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Zhat Vash Fleet Reaches Coppelius (text key `STH_synthetics.209.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_coppeliusPlanet` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Our fleet has arrived as the home of the Androids on the planet Coppelius, they have created a colony and appear to be creating more synthetic androids to bolster their armies and infiltrate our worlds. Their defences are limited, but it appears they are trying to open some sort of portal, probably to bring forth backup. There is also a small 'ragtag' fleet heading towards our position.

## Trigger Conditions

The event can only fire if:

- Global flag *"sth_synthetics_coppelius_romulan_player"* is set
- **The owner:**
  - Is player-controlled
- **Not:** Global flag *"sth_synthetics_coppelius_romulan_player_complete"* is set
- **The owner:**
  - Country flag *"sth_synthetics_coppelius_romulan_player"* is set
- **The owner:**
  - Country flag *"romulan_star_empire"* is set

## Options (2)

1. Attack the Planet.
2. Abandon the attack.

## Option 1 of 2: Attack the Planet.

Button text key: `STH_synthetics.209.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Android Defence Fleet
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
- **The newly created fleet:**
  - Transfer ownership to: Target "coppelius council"
  - **Create a new ship:**
    - Name:
    - Design: La Sirena
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Set Location:**
    - **Target:** event_target:coppelius_planet
    - +50 Distance
    - Angle:
  - Set fleet flag *"android_defence_fleet"*
  - Set Fleet Stance: Aggressive
- **The owner:**
  - **Enable special project:**
    - Name: SYNTH 5 PROJECT
    - Location: Event Target:Coppelius Planet

### Flags set

`android_defence_fleet`

## Option 2 of 2: Abandon the attack.

Button text key: `STH_synthetics.209.b`

### Effects

- **The owner:**
  - Trigger event [STH_synthetics.211](https://www.stnewhorizons.org/ai/events/STH_synthetics.211.md) after 5 days

### Triggers events

- [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.211.md) (`STH_synthetics.211`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

## Triggers (1)

Events this event fires:

- [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.211.md) (`STH_synthetics.211`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Zhat Vash Fleet Reaches Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.209.md) (`STH_synthetics.209`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Zhat Vash Fleet Reaches Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.209.md) (`STH_synthetics.209`) <- **this event**
- depth 1: [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.211.md) (`STH_synthetics.211`)

## Flags set by this event

`android_defence_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

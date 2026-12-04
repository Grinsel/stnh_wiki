# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.20`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.20](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

Our observation team monitoring the planet Kaminar has contacted us, it looks like the decisive battle for the planet has concluded, our interventions could prove to have been crucial in either saving lives or condemning one side to victory or defeat. We should contact the planet to see which side has come out victorious.

## Options (6)

1. Contact the planet.
2. Open a channel to the planet.
3. Hail the surface.
4. Contact the planet.
5. Hail the surface.
6. Hail the surface.

## Option 1 of 6: Contact the planet.

Button text key: `STH_kelpien_flavour.20.a`

### Shows if

The option is only shown if:

- Country flag *"kaminar_civil_war_kelpien"* is set
- Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_hero"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.21](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md) after 10 days
    - **33:**
      - Trigger event [STH_kelpien_flavour.22](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md) after 10 days
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.23](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.21`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md)
- [`STH_kelpien_flavour.22`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md)
- [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)

## Option 2 of 6: Open a channel to the planet.

Button text key: `STH_kelpien_flavour.20.b`

### Shows if

The option is only shown if:

- Country flag *"kaminar_civil_war_baul"* is set
- Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_hero"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.24](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md) after 10 days
    - **33:**
      - Trigger event [STH_kelpien_flavour.41](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) after 10 days
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.42](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.24`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) (`STH_kelpien_flavour.41`)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) (`STH_kelpien_flavour.42`)

## Option 3 of 6: Hail the surface.

Button text key: `STH_kelpien_flavour.20.c`

### Shows if

The option is only shown if:

- Country flag *"kaminar_civil_war_kelpien"* is set
- Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_talshiar"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.21](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md)
    - **33:**
      - Trigger event [STH_kelpien_flavour.22](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md)
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.23](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)

### Triggers events

- [`STH_kelpien_flavour.21`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md)
- [`STH_kelpien_flavour.22`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md)
- [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)

## Option 4 of 6: Contact the planet.

Button text key: `STH_kelpien_flavour.20.d`

### Shows if

The option is only shown if:

- Country flag *"kaminar_civil_war_baul"* is set
- Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_talshiar"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.24](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md) after 10 days
    - **33:**
      - Trigger event [STH_kelpien_flavour.41](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) after 10 days
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.42](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.24`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) (`STH_kelpien_flavour.41`)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) (`STH_kelpien_flavour.42`)

## Option 5 of 6: Hail the surface.

Button text key: `STH_kelpien_flavour.20.e`

### Shows if

The option is only shown if:

- **All of:**
  - Country flag *"kaminar_civil_war_kelpien"* is set
  - **None of these:**
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_hero"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.21](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md)
    - **33:**
      - Trigger event [STH_kelpien_flavour.22](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md)
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.23](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)

### Triggers events

- [`STH_kelpien_flavour.21`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md)
- [`STH_kelpien_flavour.22`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md)
- [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)

## Option 6 of 6: Hail the surface.

Button text key: `STH_kelpien_flavour.20.e`

### Shows if

The option is only shown if:

- **All of:**
  - Country flag *"kaminar_civil_war_baul"* is set
  - **None of these:**
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_hero"* is set AND Country flag *"kaminar_civil_war_1_best"* is set AND Country flag *"kaminar_civil_war_2_best"* is set
      - Trigger event [STH_kelpien_flavour.24](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md)
    - **33:**
      - Trigger event [STH_kelpien_flavour.41](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) after 10 days
    - **33:**
      - **Modifier:**
        - `add = 77`
        - Country flag *"kaminar_civil_war_none"* is set AND Country flag *"kaminar_civil_war_1_bad"* is set AND Country flag *"kaminar_civil_war_2_bad"* is set
      - Trigger event [STH_kelpien_flavour.42](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.24`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) (`STH_kelpien_flavour.41`)
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) (`STH_kelpien_flavour.42`)

## Triggered By (8)

Events that fire this event:

- [`STH_kelpien_flavour.16`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.16.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.17`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.17.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.18`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.55`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.55.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.56`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.56.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.57`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md) - via its own effects (not a specific option)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.200.md) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [`STH_kelpien_flavour.21`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.21.md) - from option 1, option 3, option 5
- [`STH_kelpien_flavour.22`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.22.md) - from option 1, option 3, option 5
- [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md) - from option 1, option 3, option 5
- [`STH_kelpien_flavour.24`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.24.md) - from option 2, option 4, option 6
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.41.md) (`STH_kelpien_flavour.41`) - from option 2, option 4, option 6
- [The Ba'ul High Council](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.42.md) (`STH_kelpien_flavour.42`) - from option 2, option 4, option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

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
- depth 20: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.20.md) (`STH_kelpien_flavour.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

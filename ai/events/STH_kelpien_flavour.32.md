# Greetings Kelpien Tribes

- **Type:** Event
- **ID:** `STH_kelpien_flavour.32`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.32](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** Greetings Kelpien Tribes (text key `STH_kelpien_flavour.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

The Kelpien Tribes have responded to our messages, it looks like after a defining battle with the Ba'ul they have come out as winners. The council of Elders which appear to be governing the planet until a full government can be formed do not seem to be responding to our messages and it's clear that our choices during the revolution have not gone unnoticed by the authorities on the planet. It appears that all Ba'ul presence on the planet is now gone leaving the future of Kaminar in the hands of the Kelpiens.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarKelpienPlanet"*
  - Demolish: **Primitive Dwellings**
  - Demolish: **Regional Capitals**
  - Demolish: **Primitive Farms**
  - Demolish: **Primitive Power Plant**
  - Remove planet flag *"kaminar_civil_war_ongoing"*
  - **Every Galaxy Species:**
    - **Where:**
      - Species class is **Silicoid**
    - Kill All Pop: **yes**
- **Create a new country:**
  - Name: Kelpien Duchies
  - Type: Fail text
  - Ignore Initial Colony Error: **yes**
  - **Civics:**
    - Civic: Bulwark of the Herd
    - Civic: Agrarian Idyll
  - Origin: Galactic Explorers
  - Authority: Democratic
  - Name List: Kelpien
  - **Ethos:**
    - Ethic: Fanatic Pacifist
    - Ethic: Egalitarian
  - Species: Event Target:KelpianSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Kelpian.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1972
      - customcolor1972
      - null
      - null
  - Ship Prefix: K D
  - **Effect:**
    - Set Graphical Culture: Generic 01
    - Establish Communications No Message: Root.Owner
    - Set country flag *"kelpian_duchies"*
    - Remember this globally as target *"kelpian_duchies"*
- **The newly created country:**
  - Set country flag *"sth_medium_country"*
  - **The species:**
    - Remember this globally as target *"kelpienSpecies"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Transfer ownership to: Target "kelpian duchies"
  - Set Capital: **yes**
  - **Create Pop Group:**
    - Species: Event Target:KelpianSpecies
  - **Create Pop Group:**
    - Species: Event Target:KelpianSpecies
  - **Create Pop Group:**
    - Species: Event Target:KelpianSpecies
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "kelpian duchies"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "kelpian duchies"

## Options (1)

1. We must watch the Kelpien Tribes.

## Option 1 of 1: We must watch the Kelpien Tribes.

Button text key: `STH_kelpien_flavour.32.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"kelpian_duchies"* is set
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - **Modify Species:**
      - Species: Event Target:KelpianSpecies
      - Base: Event Target:KelpianSpecies
      - Lose trait: **Pre-Vahar'ai Kelpien**
      - Lose trait: **Cowards**
      - Gain trait: **Post-Vahar'ai Kelpien**
      - Change Scoped Species: **yes**
- **Target "kelpian duchies":**
  - Apply opinion modifier *"opinion_insult"* towards FROM

## Triggered By (1)

Events that fire this event:

- [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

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
- depth 21: [`STH_kelpien_flavour.23`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.23.md)
- depth 22: [Greetings Kelpien Tribes](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.32.md) (`STH_kelpien_flavour.32`) <- **this event**

## Flags set by this event

`kelpian_duchies`, `sth_medium_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

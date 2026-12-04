# Devil in the Dark

- **Type:** Event
- **ID:** `STH_galactic_features.2011`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2011](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Devil in the Dark (text key `STH_galactic_features.2011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_janusVI` ([image](https://www.stnewhorizons.org/pictures/janusVI.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Deep in the caverns of \[From.GetName\], the science team dispatched to discover more about the creatures behind the recent attacks on the mining programme have encountered a so called 'devil in the dark' guarding a small clutch of spherical, metallic eggs.

While the universal translator fails to identify conventional speech, the creature shows itself to be intelligent after etching the words 'no kill I' on the stone floor.

The creatures, revealed as the silicoid 'Horta', communicate using sophisticated chemical emissions. With the new parameters known, a bespoke universal translator has some success in opening a dialogue with the race.

Keen to learn more about the wider galaxy, the Horta offer their services as miners to the \[Root.GetName\] on the provision that they can direct future expansion on \[From.GetName\] to avoid their nursery chambers.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_galactic_features.2011.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Carrier Flag: Horta Discovered
    - **Change Pc:**
      - Class: Class C (Geoinactive)
      - Inherit Entity: **yes**
    - **Create a new species:**
      - Name: Horta
      - Class: Silicoid
      - Portrait: Horta
      - Homeworld: THIS
      - Namelist: Horta
      - **Traits:**
        - Trait: Silicon Lifeform
        - Trait: Extreme Longevity
        - Trait: Slow Breeders
        - Ideal Planet Class: Class C (Geoinactive)
    - **Last Created Species:**
      - Remember this globally as target *"hortaSpecies"*
    - **Create Colony:**
      - Owner: Root
      - Species: Event Target:HortaSpecies
      - Ethos: Owner
    - Transfer ownership to: The root scope
    - **Repeat while:**
      - `count = 5`
      - **Create Pop Group:**
        - Species: Event Target:HortaSpecies
    - **Create Pop Group:**
      - Species: Owner Species
    - Rename to **"Janus VI"**
    - Clear Deposits: **yes**
    - Add deposit: **Majestic Caverns**
    - Add deposit: **Majestic Caverns**
    - Add deposit: **Majestic Caverns**
    - Add deposit: **Pergium Rich Caves**
    - Add deposit: **Pergium Rich Caves**
    - Add deposit: **Pergium Rich Caves**
    - Add deposit: **Vault of Tomorrow**
    - Add district: **Industrial District**
    - Build: **Stone of Memory**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HortaSpecies
    - Name:
    - +3 Skill
  - **The source:**
    - Remove planet flag *"janus_mining_expansion"*

## Triggered By (2)

Events that fire this event:

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`) - via option 1 "Send a science team to investigate."
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`) - via option 1 "Send another science team to investigate."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) (`STH_galactic_features.2011`) <- **this event**
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) (`STH_galactic_features.2020`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) (`STH_galactic_features.2021`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

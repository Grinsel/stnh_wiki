# Ambush

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.42`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.42](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Ambush (text key `STH_MirrorUniverse_tng_event.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

As the fleet returns to our galaxy, our sensors signal the inbound warp signatures of a Klingon-Cardassian Alliance, it appears they are looking to ambush us and steal the research we have obtained.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Terran Crossover Location
  - Remember this globally as target *"terran_crossover_location"*
- **Create a new country:**
  - Name: Klingon-Cardassian Alliance Ambush
  - Type: Pirate
  - Name List: Klingon
  - Species: Event Target:KlingonSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Mirror2.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Stripes.Dds
    - **Colors:**
      - customcolor1601
      - customcolor557
      - null
      - null
  - **Effect:**
    - Set Graphical Culture: Kc Alliance 01
    - Set country flag *"sth_event_country"*
    - Set country flag *"event_kca_ambush_country"*
    - Remember this globally as target *"event_kca_ambush_country"*
    - **Copy Techs From:**
      - **Target:** event_target:klingon_cardassian_alliance
    - Establish Communications No Message: Event Target:Terran Empire

## Options (1)

1. We will never allow it!

## Option 1 of 1: We will never allow it!

Button text key: `STH_MirrorUniverse_tng_event.42.a`

### Effects

- Set global flag *"terran_crossover_kca_ambush"*
- **Create a new fleet:**
  - Name: KCA Ambush
- **The newly created fleet:**
  - Transfer ownership to: Target "klingon cardassian alliance"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Cruiser
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Cruiser
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Cruiser
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Kc Alliance 01
    - Prefix: **no**
  - Transfer ownership to: Target "event kca ambush country"
  - Set Location: Event Target:Terran Crossover Location
  - Set fleet flag *"event_kca_ambush_flag"*
  - Set Fleet Stance: Aggressive
  - Set Aggro Range Measure From: Self
  - +150 Set Aggro Range

### Flags set

`event_kca_ambush_flag`, `terran_crossover_kca_ambush`

## Triggered By (1)

Events that fire this event:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`) - via option 1 "Obtain the schematics."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Ambush](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.42.md) (`STH_MirrorUniverse_tng_event.42`) <- **this event**

## Flags set by this event

`event_kca_ambush_country`, `event_kca_ambush_flag`, `sth_event_country`, `terran_crossover_kca_ambush`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

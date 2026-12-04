# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1015`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1015](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The subspace transmission emitted from the D'Arsay Array appears to have been carried a virus which has aggressively overrun a number of \[Root.GetName\] worlds.

Describing itself as the D'Arsay Restoration, it claims to have reincarnated billions of D'Arsay personalities stored in the array.

Fortunately, the virus' spread has been halted, but only war itself will allow us to reclaim our territory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "darsay array system" exists
- **Then do:**
  - **Random System Within Border:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the capital world
      - **Any System Planet:**
        - Is a colony
    - Remember this globally as target *"darsay_array_system"*
- **Effect On Blob:**
  - Center: Event Target:Darsay Array System
  - +0.25 Owned Planets Percentage
  - **Planet Limit:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
  - **Effect:**
    - Set star flag *"darsay_restoration_flip"*
- **Create a new country:**
  - Name: D'Arsay Restoration
  - Name List: MAM2
  - Type: Fail text
  - Ship Prefix: DV
  - Species: Root
  - Ignore Initial Colony Error: **yes**
  - Day Zero Contact: **no**
  - **Ethos:**
    - Ethic: Authoritarian
    - Ethic: Fanatic Spiritualist
  - Authority: Imperial
  - **Civics:**
    - Civic: Korgano
    - Civic: Masaka
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Darsay.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1492
      - black
      - null
      - null
  - **Effect:**
    - Remember this globally as target *"darsay_restoration"*
    - Set country flag *"darsay_restoration"*
    - Set country flag *"sth_event_country"*
- **For every owned planet:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **The star system:**
      - Star flag *"darsay_restoration_flip"* is set
  - Transfer ownership to: Target "darsay restoration"
  - Transfer control to: Target "darsay restoration"
- **Target "darsay restoration":**
  - **Pick a random owned planet:**
    - **Target "darsay restoration":**
      - **Copy Techs From:**
        - **Target:** Root
        - **Except:**
  - Establish Communications No Message: Root
  - **Pick a random owned planet:**
    - **The newly created fleet:**
      - Set Location: Prev
  - **Modify Species:**
    - Species: This
    - Gain trait: **D'Arsay Personality**
    - Lose trait: **Assimilated**
  - **If the following is true:**
    - Species class is **Cybernetic**
    - **Not:** Has trait **Assimilated**
  - **Then do:**
    - **Modify Species:**
      - Species: This
      - Gain trait: **Assimilated**
  - **The species:**
    - **Rename Species:**
      - Name List: Darsay Name
  - **Create a new leader:**
    - Class: Scientist
    - Species: Owner Species
    - Name: Orsano
    - +1 Skill
  - Assign leader: last_created_leader
  - **Randomly choose one of:**
    - **10:**
      - Apply modifier **"The Waxing Cycle: Masaka"** for -1 days
    - **10:**
      - Apply modifier **"The Waxing Cycle: Korgano"** for -1 days

## Options (3)

1. We will reclaim these worlds.
2. Conflict would be pointless.
3. Become the D'Arsay Restoration.

## Option 1 of 3: We will reclaim these worlds.

Button text key: `STH_galactic_features.1015.a`

### Effects

- **Add Casus Belli:**
  - Type: Cb Claim
  - Who: Root
  - `days = 10000`
- **Declare War:**
  - **Target:** event_target:darsay_restoration
  - Name: D'Arsay Restoration War
  - Attacker War Goal: Wg Conquest
- **Target "darsay restoration":**
  - **For every owned planet:**
    - **The root scope:**
      - **Set War Goal:**
        - Type: Wg Conquest
        - **Target:** this
        - Enemy: Event Target:Darsay Restoration

## Option 2 of 3: Conflict would be pointless.

Button text key: `STH_galactic_features.1015.b`

## Option 3 of 3: Become the D'Arsay Restoration.

Button text key: `STH_galactic_features.1015.c`

### Effects

- Trigger event [STH_galactic_features.1016](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md)

### Triggers events

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`)

## Triggered By (1)

Events that fire this event:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`) - from option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`)
- depth 2: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`) <- **this event**
- depth 3: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`)

## Flags set by this event

`darsay_restoration`, `darsay_restoration_flip`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Klingon Great Houses

- **Type:** Event
- **ID:** `STH_klingon_houses.4`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.4](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** The Klingon Great Houses (text key `STH_klingon_mechanics.1500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

The Klingon Empire has always been led by powerful houses, but every so often a new house reaches the level of greatness and worthy of a position at the top of Klingon society. The \[great_house_target.GetName\] has battled their way to the top and are ready to make their mark within the Klingon Empire.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_martok"* is set
    - Country type is **Great House**
  - Remember this as target *"klingon_martok"*
  - Remember this as target *"great_house_target"*
  - Set country flag *"new_created_great_house"* (30 days)
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:KlingonSpecies
  - Name: Urthog
  - Gender: Male
  - +45 Set Age
  - +3 Skill
  - **Traits:**
    - Trait: Agrarian Upbringing
    - Trait: Order of Kahless
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"sth_klingon_ho_martok"*
    - Set leader flag *"leader_klingon_house_martok"*
- **The newly created leader:**
  - Remember this as target *"factionLeader"*
  - Transfer ownership to: Target "klingon martok"
- Gain 100 intel on Target "sth klingon ho martok"
- **Random System Within Border:**
  - **Where:**
    - **None of these:**
      - **Any System Planet:**
        - Is the capital world
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **Any System Planet:**
        - Is a colony
  - Set star flag *"great_houseOwned"*
  - Set star flag *"great_houseOwner:@root"*
  - Remember this as target *"great_house_hq_new"*
  - **Random System Planet:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `add = 100`
        - Is Star: **no**
        - Is Moon: **no**
        - Is Asteroid: **no**
      - **Modifier:**
        - `add = 50`
        - Is a colony
      - **Modifier:**
        - `add = 10`
        - Is Star: **no**
    - Remember this as target *"kdf_great_house_hq"*
  - **Spawn Megastructure:**
    - Name: Great House HQ
    - Type: The Great Houses of the Klingon Empire
    - +165 Orbit Distance
    - +230 Orbit Angle
    - Owner: Event Target:Klingon Martok
    - Graphical Culture: Klingon
    - Random Pos: **yes**
    - **Init Effect:**
      - Rename to **"House Of Martok HQ"**
      - Set Megastructure Flag: Klingon House Martok Hq

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set global flag *"gh_martok_exists"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_martok"* is set
  - Remove country flag *"new_great_house"*
  - Assign leader: Target "factionLeader"

### Flags set

`gh_martok_exists`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.1502`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1502.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_klingon_mechanics.1502`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1502.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.1502`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1502.md)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.1.md) (`STH_klingon_houses.1`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.10.md) (`STH_klingon_houses.10`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.11.md) (`STH_klingon_houses.11`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2.md) (`STH_klingon_houses.2`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3.md) (`STH_klingon_houses.3`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.4.md) (`STH_klingon_houses.4`) <- **this event**
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.5.md) (`STH_klingon_houses.5`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.6.md) (`STH_klingon_houses.6`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.7.md) (`STH_klingon_houses.7`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.8.md) (`STH_klingon_houses.8`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.9.md) (`STH_klingon_houses.9`)

## Flags set by this event

`fixPortrait`, `gh_martok_exists`, `great_houseOwned`, `great_houseOwner:@root`, `klingon_house_martok_hq`, `leader_klingon_house_martok`, `new_created_great_house`, `sth_klingon_ho_martok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Klingon Great Houses

- **Type:** Event
- **ID:** `STH_klingon_houses.101`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.101](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.101)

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

- **None of the following:**
  - **The owner:**
    - **Any Owned Megastructure:**
      - Megastructure flag *"gh_mrek_hq"* is set
- **Not:** Global flag *"gh_mrek_exists"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Get Kdf Gh Country:**
  - **Target:** house_country
- **Pick a random country:**
  - **Where:**
    - Country flag *"sth_klingon_ho_mrek"* is set
    - Country type is **Great House**
  - Remember this as target *"klingon_mrek"*
- **The owner:**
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
      - +25 Orbit Distance
      - Owner: Event Target:Klingon Mrek
      - Graphical Culture: Klingon
      - Random Pos: **yes**
      - **Init Effect:**
        - Rename to **"\[This.Owner.GetName\] HQ"**
        - Set Megastructure Flag: Klingon House Mrek Hq

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set global flag *"gh_mrek_exists"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"new_great_house"* is set
  - Remove country flag *"new_great_house"*

### Flags set

`gh_mrek_exists`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics.151`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.151.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_klingon_mechanics.151`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.151.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.151`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.151.md)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.101.md) (`STH_klingon_houses.101`) <- **this event**
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.102.md) (`STH_klingon_houses.102`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.103.md) (`STH_klingon_houses.103`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.104.md) (`STH_klingon_houses.104`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.105.md) (`STH_klingon_houses.105`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.106.md) (`STH_klingon_houses.106`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.107.md) (`STH_klingon_houses.107`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.108.md) (`STH_klingon_houses.108`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.109.md) (`STH_klingon_houses.109`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.110.md) (`STH_klingon_houses.110`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.111.md) (`STH_klingon_houses.111`)

## Flags set by this event

`gh_mrek_exists`, `great_houseOwned`, `great_houseOwner:@root`, `klingon_house_mrek_hq`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

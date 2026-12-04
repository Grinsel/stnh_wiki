# STH_klingon_mechanics_new.163

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.163`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.163](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set OR Has valid civic: **Great Houses**
- **For any subject where:**
  - Is Great House Country: **yes**
  - Is at peace
- **Count Subject:**
  - Count: at least 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Is at peace
  - Remember this as target *"factionCountryTemp"*
  - **Random Relation:**
    - **Where:**
      - Is Great House Country: **yes**
      - Is at peace
      - **None of these:**
        - **Has Relation Flag:**
          - Who: Event Target:FactionCountryTemp
          - Flag: HouseFeud
        - **Has Relation Flag:**
          - Who: Event Target:FactionCountryTemp
          - Flag: HouseAlliance
        - Is the same as Target "factionCountryTemp"
      - **Opinion Level:**
        - Who: Event Target:FactionCountryTemp
        - Level: at most neutral
    - Remember this as target *"houseFeudTargetCountry"*
    - Set country flag *"houseFeudTargetCountry_1"* (10 days)
  - Set country flag *"houseFeudTargetCountry_2"* (10 days)
- **If the following is true:**
  - Target "factionCountryTemp" exists
  - Target "houseFeudTargetCountry" exists
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - **Randomly choose one of:**
        - **33:**
          - Set country flag *"house_food_flavour_1"* (30 days)
        - **33:**
          - Set country flag *"house_food_flavour_2"* (30 days)
        - **33:**
          - Set country flag *"house_food_flavour_3"* (30 days)
      - Trigger event [STH_klingon_mechanics_new.164](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md)
    - **30:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Feuding Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md) (`STH_klingon_mechanics_new.164`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md) <- **this event**
- depth 1: [Feuding Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md) (`STH_klingon_mechanics_new.164`)
- depth 2: [House feud heats up again](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) (`STH_klingon_mechanics_new.171`)

## Flags set by this event

`house_food_flavour_1`, `house_food_flavour_2`, `house_food_flavour_3`, `houseFeudTargetCountry_1`, `houseFeudTargetCountry_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

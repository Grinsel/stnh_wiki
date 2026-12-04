# STH_klingon_mechanics_new.167

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.167`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.167](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.167)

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

- Has valid civic: **Great Houses**
- **For any subject where:**
  - Is Great House Country: **yes**
  - Is at peace
  - Country flag *"has_house_feud"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"has_house_feud"* is set
    - **Not:** Country flag *"klingon_forced_peace"* is set
  - Remember this as target *"factionCountryTemp"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Is at peace
    - **Not:** Is the same as Target "factionCountryTemp"
    - **Not:** Country flag *"klingon_forced_peace"* is set
    - **Any one of:**
      - **Has Relation Flag:**
        - Who: Event Target:FactionCountryTemp
        - Flag: HouseFeud
      - **Has Opinion Modifier:**
        - Who: Event Target:FactionCountryTemp
        - Modifier: Feuding Houses
  - Remember this as target *"houseWarTargetCountry"*
- **If the following is true:**
  - Target "factionCountryTemp" exists
  - Target "houseWarTargetCountry" exists
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_klingon_mechanics_new.168](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.168.md)
    - **50:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Warring Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.168.md) (`STH_klingon_mechanics_new.168`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.167`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.167.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.167`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.167.md) <- **this event**
- depth 1: [Warring Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.168.md) (`STH_klingon_mechanics_new.168`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

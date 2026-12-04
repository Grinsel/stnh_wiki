# STH_klingon_mechanics_new.165

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.165`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.165](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.165)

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
        - Level: at least good
    - Remember this as target *"houseAllianceTargetCountry"*
- **If the following is true:**
  - Target "factionCountryTemp" exists
  - Target "houseAllianceTargetCountry" exists
- **Then do:**
  - Trigger event [STH_klingon_mechanics_new.166](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.166.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Allied Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.166.md) (`STH_klingon_mechanics_new.166`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.165`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.165.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.165`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.165.md) <- **this event**
- depth 1: [Allied Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.166.md) (`STH_klingon_mechanics_new.166`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

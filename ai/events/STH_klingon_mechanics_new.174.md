# STH_klingon_mechanics_new.174

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.174`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.174](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.174)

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
  - Country flag *"house_alliance"* is set
  - Is at peace
  - **Count Relation:**
    - **Where:**
      - Is at peace
      - **Not:** Is the same as The previous scope
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
      - Is Great House Country: **yes**
    - Count: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"house_alliance"* is set
  - Remember this as target *"factionCountryTemp"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Is at peace
    - **Not:** Is the same as Target "factionCountryTemp"
    - **Any one of:**
      - **Has Relation Flag:**
        - Who: Event Target:FactionCountryTemp
        - Flag: HouseAlliance
      - **Has Opinion Modifier:**
        - Who: Event Target:FactionCountryTemp
        - Modifier: Allied Houses
    - **Opinion Level:**
      - Who: Event Target:FactionCountryTemp
      - Level: at most poor
  - Remember this as target *"housePeaceTargetCountry"*
- **If the following is true:**
  - Target "factionCountryTemp" exists
  - Target "housePeaceTargetCountry" exists
- **Then do:**
  - Trigger event [STH_klingon_mechanics_new.175](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.175.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [House Feuds](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.175.md) (`STH_klingon_mechanics_new.175`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.174`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.174.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.174`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.174.md) <- **this event**
- depth 1: [House Feuds](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.175.md) (`STH_klingon_mechanics_new.175`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

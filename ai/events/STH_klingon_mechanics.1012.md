# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1012`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1012](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The \[Root.GetName\] is strengthened by our houses working together. You have my gratitude for naming me as your successor, \[Root.GetRulerName\].

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - Country type is **Great House**
  - **Then do:**
    - Remember this as target *"factionCountryTemp"*
  - **Otherwise:**
    - Get Faction Country Temp: **yes**

## Options (1)

1. Qapla'.

## Option 1 of 1: Qapla'.

Button text key: `STH_klingon_mechanics.1012.a`

### Effects

- Assign leader: The source -> The leader
- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Target "faction country temp" exists
      - **None of the following:**
        - **Has Relation Flag:**
          - Flag: HouseFeud
          - Who: Event Target:Faction Country Temp
    - Add Medium House Loyalty: **yes**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"
  - **Every Subject:**
    - **Where:**
      - Target "faction country temp" exists
      - **Has Relation Flag:**
        - Flag: HouseFeud
        - Who: Event Target:Faction Country Temp
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **25:**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_low"* towards Target "faction country temp"
          - Add Small House Disloyalty: **yes**
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_med"* towards Target "faction country temp"
        - **25:**
          - Apply opinion modifier *"opinion_house_unfairly_favoured_high"* towards Target "faction country temp"
  - **Every Subject:**
    - **Where:**
      - Target "faction country temp" exists
      - **Has Relation Flag:**
        - Flag: HouseAlliance
        - Who: Event Target:Faction Country Temp
    - Add Small House Loyalty: **yes**
    - ***Behind the scenes:***
      - **Randomly choose one of:**
        - **60:**
        - **40:**
          - Apply opinion modifier *"opinion_house_loyalty"* towards Target "faction country temp"

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1011.md) (`STH_klingon_mechanics.1011`) - via option 1 "Nominate \[greatHouse4.GetName\].", option 2 "Nominate \[greatHouse5.GetName\].", option 3 "Nominate \[greatHouse6.GetName\]."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1011.md) (`STH_klingon_mechanics.1011`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1012.md) (`STH_klingon_mechanics.1012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

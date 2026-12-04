# Augmented Realities

- **Type:** Event
- **ID:** `STH_klingon_story.1011`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1011](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Augmented Realities (text key `STH_klingon_story.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

In the aftermath of the anger from the Human Augment virus that has rampaged across \[Root.GetName\] space, the \[rebelHouseCountry.GetName\] have declared open revolt, vowing to overthrow \[Root.GetRulerTitle\] \[Root.GetRulerName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Pop Faction:**
  - **Where:**
    - Is Great House Faction: **yes**
    - The leader exists
    - **The leader:**
      - Is the same as The root scope -> The leader
  - Remember this as target *"leaderHouse"*
  - Get Faction Country Temp: **yes**
  - **Target "factionCountryTemp":**
    - Remember this as target *"leaderHouseCountry"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Is the same as Target "leaderHouseCountry"
  - **Weights:**
    - `base = 10`
    - **Modifier:**
      - `add = 100`
      - **Has Relation Flag:**
        - Flag: HouseFeud
        - Who: Event Target:LeaderHouseCountry
    - **Modifier:**
      - `add = -5`
      - **Has Relation Flag:**
        - Flag: HouseAlliance
        - Who: Event Target:LeaderHouseCountry
  - Remember this as target *"rebelHouseCountry"*
  - Get Faction Country Temp: **yes**
- **Target "rebelHouseCountry":**
  - **Add Casus Belli:**
    - Type: Cb House Feud
    - Who: Event Target:LeaderHouseCountry
    - `days = 360`
  - **Declare War:**
    - **Target:** event_target:leaderHouseCountry
    - Attacker War Goal: Wg House Feud
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **None of these:**
      - Is the same as Target "leaderHouseCountry"
      - Is the same as Target "rebelHouseCountry"
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `add = 100`
        - **Has Relation Flag:**
          - Flag: HouseFeud
          - Who: Event Target:RebelHouseCountry
      - **Modifier:**
        - `add = 50`
        - **None of the following:**
          - **Has Relation Flag:**
            - Flag: HouseAlliance
            - Who: Event Target:RebelHouseCountry
      - Join War: Event Target:RebelHouseCountry
    - **1:**
      - **Modifier:**
        - `add = 100`
        - **Has Relation Flag:**
          - Flag: HouseFeud
          - Who: Event Target:LeaderHouseCountry
      - **Modifier:**
        - `add = 50`
        - **None of the following:**
          - **Has Relation Flag:**
            - Flag: HouseAlliance
            - Who: Event Target:LeaderHouseCountry
      - Join War: Event Target:LeaderHouseCountry

## Options (1)

1. Traitors!

## Option 1 of 1: Traitors!

Button text key: `STH_klingon_story.1011.a`

**Tooltip:** *\[Root.GetName\] stands divided with some of the Great Houses supporting \[rebelHouseCountry.GetName\], and others pledging their loyalty to \[Root.GetRulerTitle\] \[Root.GetRulerName\]. Civil War begins.* (key `STH_klingon_story.1011.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **None of these:**
        - Is the same as Target "leaderHouseCountry"
        - Is the same as Target "rebelHouseCountry"
    - **Randomly choose one of:**
      - **1:**
        - **Modifier:**
          - `add = 100`
          - **Has Relation Flag:**
            - Flag: HouseFeud
            - Who: Event Target:RebelHouseCountry
        - **Modifier:**
          - `add = 50`
          - **None of the following:**
            - **Has Relation Flag:**
              - Flag: HouseAlliance
              - Who: Event Target:RebelHouseCountry
        - Join War: Event Target:RebelHouseCountry
      - **1:**
        - **Modifier:**
          - `add = 100`
          - **Has Relation Flag:**
            - Flag: HouseFeud
            - Who: Event Target:LeaderHouseCountry
        - **Modifier:**
          - `add = 50`
          - **None of the following:**
            - **Has Relation Flag:**
              - Flag: HouseAlliance
              - Who: Event Target:LeaderHouseCountry
        - Join War: Event Target:LeaderHouseCountry

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Join War: Event Target:LeaderHouseCountry
- **Every Owned Ship:**
  - **Where:**
    - Ship class is **Military Ship**
  - **The fleet:**
    - Remember this as target *"cloneShipTempFleet"*
  - **Pick a random country:**
    - **Where:**
      - Is Great House Country: **yes**
      - Is at war with The root scope
    - Remember this as target *"defectingHouse"*
  - **Randomly choose one of:**
    - **15:**
    - **10:**
      - Remember this as target *"cloneShipTemp"*
      - **Create a new fleet:**
        - Name: \[DefectingHouse.GetName\] Militia
        - **Effect:**
          - Transfer ownership to: Target "defectingHouse"
          - Set Location: Event Target:CloneShipTempFleet
          - CloneShipEffect: **yes**
      - **Target "cloneShipTemp":**
        - Delete Ship: This

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`) - via option 1 "Understood."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`) <- **this event**
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

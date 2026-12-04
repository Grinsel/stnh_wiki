# Diplomat Escort

- **Type:** Event
- **ID:** `STH_militaryship.101`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.101](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort (text key `STH_militaryship.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

We have been contacted by our diplomatic contacts within the \[militarymission_escort_country1.GetName\] and \[militarymission_escort_country2.GetName\] who wish to meet to improve their relationship. They have asked us to mediate the event and expressed an interest in \[militarymissionLeader1.GetName\]'s assistance as a mediator, although they will accept another recommendation if we prefer. One of our diplomatic envoys \[militarymissionEnvoy1.GetName\] will represent our envoys during the mission. We must first report to \[militarymission_escort_country1.GetName\]'s homeworld to begin the discussions.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"militaryMission_diplomaticEscort_cooldown"* is set
- Diplomacy Missions: **yes**
- **For any owned leader where:**
  - Is Hero: **yes**
  - Is Stnh Commander: **yes**
  - **Not:** Leader flag *"recentMilitaryMission"* is set
- **For any owned ship where:**
  - The leader exists
  - **The leader:**
    - Is Hero: **yes**
    - **Not:** Leader flag *"recentDiplomaticMission"* is set
- **For any neighboring country where:**
  - Is a normal country OR Is Minor Country:
  - **Not:** Is at war with The root scope
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: Root
- **For any neighboring country where:**
  - Country type is **Fail text** OR Is Minor Country:
  - **Not:** Is at war with The root scope
  - **Not:** Country flag *"temp_militarymission1"* is set
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.101 - test"*
- **Pick a random owned leader:**
  - **Where:**
    - **Any one of:**
      - Is Hero: **yes**
      - Has Total Skill: at least 1
    - **None of these:**
      - Is the ruler
      - Leader Class: Official
  - Remember this as target *"militarymissionLeader1"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Envoy
  - Remember this as target *"militarymissionEnvoy1"*
- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - **The leader:**
      - Is the same as Target "militarymissionLeader1"
  - Remember this as target *"militarymissionFleet1"*
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with The root scope
    - Country type is **Fail text** OR Is Minor Country:
    - Is not an Assimilator
    - Is Infester: **no**
    - **Not:** Is at war with The root scope
    - The capital planet exists
    - **The capital planet:**
      - **The star system:**
        - Has Access Fleet: Root
  - **The capital planet:**
    - Remember this as target *"militarymission_escort_target1"*
  - Remember this as target *"militarymission_escort_country1"*
  - Set country flag *"temp_militarymission1"* (10 days)
  - Set country flag *"militarymission_escort_country1"* (800 days)
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with The root scope
    - Country type is **Fail text** OR Is Minor Country:
    - **Not:** Is at war with The root scope
    - Is not an Assimilator
    - Is Infester: **no**
    - **Not:** Country flag *"temp_militarymission1"* is set
    - The capital planet exists
    - **The capital planet:**
      - **The star system:**
        - Has Access Fleet: Root
  - **The capital planet:**
    - Remember this as target *"militarymission_escort_target2"*
  - Remember this as target *"militarymission_escort_country2"*
  - Set country flag *"militarymission_escort_country2"* (800 days)

## Options (5)

1. Accept the mission.
2. Send the Flagship.
3. Send the Flagship.
4. Send the Flagship.
5. Reject the mission.

## Option 1 of 5: Accept the mission.

Button text key: `STH_hero_mission.101.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Militarymission Escort Target1
  - Owner: Root
- ***Behind the scenes:***
  - **Target "militarymissionLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentMilitaryMission
      - `days = 720`
- Set country flag *"militaryMission_diplomaticEscort_cooldown"* (720 days)

### Flags set

`militaryMission_diplomaticEscort_cooldown`, `recentMilitaryMission`

## Option 2 of 5: Send the Flagship.

Button text key: `STH_hero_mission.101.c`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Has trait **Hero**

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Militarymission Escort Target1
  - Owner: Root
- ***Behind the scenes:***
  - **Target "militarymissionLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentMilitaryMission
      - `days = 720`
- Set country flag *"militaryMission_diplomaticEscort_cooldown"* (720 days)

### Flags set

`militaryMission_diplomaticEscort_cooldown`, `recentMilitaryMission`

## Option 3 of 5: Send the Flagship.

Button text key: `STH_hero_mission.101.d`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Has trait **Elite Admiral**

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Militarymission Escort Target1
  - Owner: Root
- ***Behind the scenes:***
  - **Target "militarymissionLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentMilitaryMission
      - `days = 720`
- Set country flag *"militaryMission_diplomaticEscort_cooldown"* (720 days)

### Flags set

`militaryMission_diplomaticEscort_cooldown`, `recentMilitaryMission`

## Option 4 of 5: Send the Flagship.

Button text key: `STH_hero_mission.101.e`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Has trait **Legendary Admiral**

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Militarymission Escort Target1
  - Owner: Root
- ***Behind the scenes:***
  - **Target "militarymissionLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentMilitaryMission
      - `days = 720`
- Set country flag *"militaryMission_diplomaticEscort_cooldown"* (720 days)

### Flags set

`militaryMission_diplomaticEscort_cooldown`, `recentMilitaryMission`

## Option 5 of 5: Reject the mission.

Button text key: `STH_hero_mission.101.b`

### Effects

- **The owner:**
  - Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"militaryMission_diplomaticEscort_cooldown"* (900 days)

### Flags set

`militaryMission_diplomaticEscort_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.101.md) (`STH_militaryship.101`) <- **this event**

## Flags set by this event

`militaryMission_diplomaticEscort_cooldown`, `militarymission_escort_country1`, `militarymission_escort_country2`, `recentMilitaryMission`, `temp_militarymission1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.1`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

The \[Root.GetName\]'s Diplomatic Service has arranged a high level conference with \[diplomatic_target1.Owner.GetRulerTitle\] \[diplomatic_target1.Owner.GetRulerName\]'s administration on \[diplomatic_target1.GetName\].

\[diplomacyHeroLeader1.GetName\] has been selected to transport the \[Root.GetName\] delegation and offer full support while the conference is in progress.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 40
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 14
- **Not:** Country flag *"STH_hero_mission.1.cooldown"* is set
- Diplomacy Missions: **yes**
- Is not an Assimilator
- Is Infester: **no**
- Is player-controlled
- **For any owned fleet where:**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Deep Space Station**
    - Ship size is **Nor-Class Station**
  - The leader exists
  - **The leader:**
    - Is Stnh Commander: OR Leader Class: Scientist
    - Is Hero: **yes**
    - Is Expedition Leader: **no**
    - **Not:** Leader flag *"recentDiplomaticMission"* is set
- **For any neighboring country where:**
  - Country type is **Fail text** OR Is Minor Country:
  - **None of these:**
    - Is at war with The root scope
    - Is an Assimilator empire
  - Is Neighbor Of: Root.Owner
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - **None of these:**
      - Ship size is **Orbital Cannon**
      - Ship size is **Deep Space Station**
      - Ship size is **Nor-Class Station**
    - The leader exists
    - **The leader:**
      - Is Stnh Commander: OR Leader Class: Scientist
      - Is Hero: **yes**
      - Is Expedition Leader: **no**
      - **Not:** Leader flag *"recentDiplomaticMission"* is set
  - Remember this as target *"diplomacyHeroFleet1"*
  - **The leader:**
    - Remember this as target *"diplomacyHeroLeader1"*
- **Random Neighbor Country:**
  - **Where:**
    - Is Neighbor Of: Root.Owner
    - Is not an Assimilator
    - Is Infester: **no**
    - Has communications with The root scope
    - Country type is **Fail text** OR Is Minor Country:
    - **Not:** Is at war with The root scope
    - The capital planet exists
    - **The capital planet:**
      - **The star system:**
        - Has Access Fleet: Root.Owner
  - **The capital planet:**
    - Remember this as target *"diplomatic_target1"*
  - End Rivalry: Root.Owner
  - **Set Closed Borders:**
    - Who: Root.Owner
    - Status: **no**
    - +800 Forced

## Options (3)

1. Set a course for \[diplomatic_target1.GetName\].
2. We cannot spare a ship for this mission.
3. Target a Typhon Pact partner instead.

## Option 1 of 3: Set a course for \[diplomatic_target1.GetName\].

Button text key: `STH_hero_mission.1.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference on \[diplomatic_target1.GetName\]
  - Location: Event Target:Diplomatic Target1
  - Owner: Root
- **Enable special project:**
  - Name: Diplomatic Conference on \[diplomatic_target1.GetName\]
  - Location: Event Target:Diplomatic Target1
  - Owner: Root
- ***Behind the scenes:***
  - **Target "diplomacyHeroLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentDiplomaticMission
      - `days = 2000`
- Set country flag *"STH_hero_mission.1.cooldown"* (2000 days)

### Flags set

`recentDiplomaticMission`, `STH_hero_mission.1.cooldown`

## Option 2 of 3: We cannot spare a ship for this mission.

Button text key: `STH_hero_mission.1.b`

### Effects

- **The owner:**
  - Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Target "diplomacyHeroLeader1":**
    - **Set Timed Leader Flag:**
      - Flag: RecentDiplomaticMission
      - `days = 2000`
  - Set country flag *"STH_hero_mission.1.cooldown"* (2000 days)

### Flags set

`recentDiplomaticMission`, `STH_hero_mission.1.cooldown`

## Option 3 of 3: Target a Typhon Pact partner instead.

Button text key: `STH_hero_mission.1.rom`

### Shows if

The option is only shown if:

- Has First Contact Dlc: **yes**
- Country flag *"romulan_star_empire"* is set AND Country flag *"typhon_option_enabled_rom"* is set AND Has researched **Holographic Chameleon Projection**
- Target "kinshayaHolyOrder" exists OR Target "breen confederacy" exists OR Target "tzenkethi coalition" exists OR Target "tholian assembly" exists OR Target "gorn empire" exists

### Effects

- Set country flag *"STH_hero_mission.1.cooldown"* (2000 days)
- **Target "diplomacyHeroLeader1":**
  - **Set Timed Leader Flag:**
    - Flag: RecentDiplomaticMission
    - `days = 2000`
- Trigger event [STH_hero_mission.100](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md)

### Triggers events

- [Organize a diplomatic conference to Typhon Pact partner capital](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md) (`STH_hero_mission.100`)

### Flags set

`recentDiplomaticMission`, `STH_hero_mission.1.cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Organize a diplomatic conference to Typhon Pact partner capital](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md) (`STH_hero_mission.100`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) (`STH_hero_mission.1`) <- **this event**
- depth 2: [Organize a diplomatic conference to Typhon Pact partner capital](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md) (`STH_hero_mission.100`)

## Flags set by this event

`recentDiplomaticMission`, `STH_hero_mission.1.cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

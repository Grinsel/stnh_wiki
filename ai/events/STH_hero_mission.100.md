# Organize a diplomatic conference to Typhon Pact partner capital

- **Type:** Event
- **ID:** `STH_hero_mission.100`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.100](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Organize a diplomatic conference to Typhon Pact partner capital (text key `STH_hero_mission.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

The \[Root.GetName\]'s Diplomatic Service can arrange a secret high level conference with one of our Typhon Pact partners. The conference will be held on the capital planet of said partner and as such may require a cloaked ship to bypass unfriendly empires on the way.

\[diplomacyHeroLeader1.GetName\] has been selected to transport the \[Root.GetName\] delegation and offer full support while the conference is in progress.

Which partner should we target?

## Options (6)

1. Target the Tholian Assembly.
2. Target the Breen Confederacy.
3. Target the Tzenkethi Coalition.
4. Target the Gorn.
5. Target the Kinshayan Holy Order.
6. We cannot spare a ship for this mission.

## Option 1 of 6: Target the Tholian Assembly.

Button text key: `STH_hero_mission.100.a`

### Shows if

The option is only shown if:

- Target "tholian assembly" exists
- **Not:** Is at war with The root scope

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tholian_assembly"* is set
      - The capital planet exists
    - **The capital planet:**
      - Remember this as target *"diplomatic_target1"*
    - End Rivalry: Root.Owner
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 1 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 2 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root

## Option 2 of 6: Target the Breen Confederacy.

Button text key: `STH_hero_mission.100.b`

### Shows if

The option is only shown if:

- Target "breen confederacy" exists
- **Not:** Is at war with The root scope

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"breen_confederacy"* is set
      - The capital planet exists
    - **The capital planet:**
      - Remember this as target *"diplomatic_target1"*
    - End Rivalry: Root.Owner
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 1 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 2 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root

## Option 3 of 6: Target the Tzenkethi Coalition.

Button text key: `STH_hero_mission.100.c`

### Shows if

The option is only shown if:

- Target "tzenkethi coalition" exists
- **Not:** Is at war with The root scope

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tzenkethi_coalition"* is set
      - The capital planet exists
    - **The capital planet:**
      - Remember this as target *"diplomatic_target1"*
    - End Rivalry: Root.Owner
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 1 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 2 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root

## Option 4 of 6: Target the Gorn.

Button text key: `STH_hero_mission.100.d`

### Shows if

The option is only shown if:

- Target "gorn empire" exists
- **Not:** Is at war with The root scope

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"gorn_empire"* is set
      - The capital planet exists
    - **The capital planet:**
      - Remember this as target *"diplomatic_target1"*
    - End Rivalry: Root.Owner
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 1 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 2 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root

## Option 5 of 6: Target the Kinshayan Holy Order.

Button text key: `STH_hero_mission.100.e`

### Shows if

The option is only shown if:

- Target "kinshaya holy order" exists
- **Not:** Is at war with The root scope

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"kinshaya_holy_order"* is set
      - The capital planet exists
    - **The capital planet:**
      - Remember this as target *"diplomatic_target1"*
    - End Rivalry: Root.Owner
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 1 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root
  - **Enable special project:**
    - Name: HERO DIPLOMATIC MISSION 2 ROM PROJECT
    - Location: Event Target:Diplomatic Target1
    - Owner: Root

## Option 6 of 6: We cannot spare a ship for this mission.

Button text key: `STH_hero_mission.1.b`

### Effects

- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) (`STH_hero_mission.1`) - via option 3 "Target a Typhon Pact partner instead."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) (`STH_hero_mission.1`)
- depth 2: [Organize a diplomatic conference to Typhon Pact partner capital](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md) (`STH_hero_mission.100`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.630`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.630](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.630)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.630.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_baseball1` ([image](https://www.stnewhorizons.org/pictures/baseball1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The officers of the \[Root.GetFleetName\] have decided to hold a baseball tournament among the crew on the ship's holodeck.

An old Earth game, many consider it obscure enough to ensure all participants go into the game as novices.

Organising the crew into a single team, the nearby \[baseballCompetitorShip.GetName\] has been challenged to assemble a team and join the competition, with the winning side promised several crates of Saurian Brandy.

## Description variant 2 of 3

The officers of the \[Root.GetFleetName\] have decided to hold a baseball tournament among the crew on the ship's holodeck.

An old Earth game, many consider it obscure enough to ensure all participants go into the game as novices.

Organising the crew into a single team, the nearby world of \[baseballCompetitorPlanet.GetName\] has been challenged to assemble a team and join the competition, with the winning side promised several crates of Saurian Brandy.

## Description variant 3 of 3

The officers of the \[Root.GetFleetName\] have decided to hold a baseball tournament among the crew on the ship's holodeck.

An old Earth game, many consider it obscure enough to ensure all participants go into the game as novices.

Splitting the crew into department-level teams, the winning side is promised a month's worth of holodeck priority.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The star system exists
  - **The star system:**
    - **For any ship in system where:**
      - **Not:** Is the same as ROOT
      - **The owner:**
        - Is the same as ROOT -> Owner
- **Then do:**
  - **The star system:**
    - **Random Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - **Not:** Is the same as ROOT
          - **The owner:**
            - Is the same as ROOT -> Owner
      - **Pick a random owned ship:**
        - **Where:**
          - **Not:** Is the same as ROOT
        - Remember this as target *"baseballCompetitorShip"*
- **Otherwise, if:**
  - The star system exists
  - **The star system:**
    - **Any System Planet:**
      - Is a colony
      - Is owned by ROOT -> The owner
- **Then do:**
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Is a colony
        - Is owned by ROOT -> The owner
      - Remember this as target *"baseballCompetitorPlanet"*
- **Otherwise, if:**
  - The star system exists
  - **The star system:**
    - **Any Neighbor System:**
      - **Any System Planet:**
        - Is a colony
        - Is owned by ROOT -> The owner
- **Then do:**
  - **The star system:**
    - **Random Neighbor System:**
      - **Where:**
        - **Any System Planet:**
          - Is a colony
          - Is owned by ROOT -> The owner
      - **Random System Planet:**
        - **Where:**
          - Is a colony
          - Is owned by ROOT -> The owner
        - Remember this as target *"baseballCompetitorPlanet"*

## Options (1)

1. Healthy competition.

## Option 1 of 1: Healthy competition.

Button text key: `STH_federation_flavour.630.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_federation_flavour.631](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.631.md) after 7 days
    - **10:**
      - Trigger event [STH_federation_flavour.632](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.632.md) after 7 days

### Triggers events

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.631.md) (`STH_federation_flavour.631`)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.632.md) (`STH_federation_flavour.632`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.631.md) (`STH_federation_flavour.631`) - from option 1
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.632.md) (`STH_federation_flavour.632`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md) (`STH_federation_flavour.630`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

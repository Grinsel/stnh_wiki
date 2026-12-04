# Encroaching Threat from the Solids

- **Type:** Event
- **ID:** `STH_dominion_story.232`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.232](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.232)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Encroaching Threat from the Solids (text key `STH_dominion_story.232.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Reports are coming into the Link that there have been more incursions into our space from the solids on the far side of the Idran anomaly. It is now increasingly clear that they do not respect our borders or fear our threats.

It is time we lured them into a situation they cannot refuse and demonstrate the true power of the Dominion.

## Trigger Conditions

The event can only fire if:

- Global flag *"bajoran_wormhole_discovered"* is set
- Target "the dominion" exists
- Country flag *"the_dominion"* is set
- **For any country where:**
  - Is player-controlled
  - Is at peace
  - **None of the following:**
    - Country flag *"1"* is set
    - `st_wormhole_trip_cooldown = true`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionTarget"* is set
  - Remember this as target *"dominionTarget"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Is Species: Morphogenic
  - Remember this as target *"founder_gamma_leader"*

## Options (2)

1. Plan the trap.
2. Refuse the plan.

## Option 1 of 2: Plan the trap.

Button text key: `STH_dominion_story.232.a`

### Effects

- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"dominionTarget"* is set
    - Trigger event [STH_dominion_story.233](https://www.stnewhorizons.org/ai/events/STH_dominion_story.233.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [New data from the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.233.md) (`STH_dominion_story.233`)

## Option 2 of 2: Refuse the plan.

Button text key: `STH_dominion_story.232.b`

## Triggered By (2)

Events that fire this event:

- [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`) - via its own effects (not a specific option)
- [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [New data from the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.233.md) (`STH_dominion_story.233`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

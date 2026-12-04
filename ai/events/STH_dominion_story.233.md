# New data from the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_dominion_story.233`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.233](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.233)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** New data from the Gamma Quadrant (text key `STH_dominion_story.233.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Greetings I am \[research_gamma_leader.GetName\] over the last few months we have been sending probes out through the Bajoran Wormhole to investigate what's out there.

We've had time to analyse the results and have come up with a number of places that we would like to send a small expedition to investigate further.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominionTrapCountry"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"julianbashir"* is set OR Leader flag *"rom"* is set OR Leader flag *"dax"* is set OR Leader flag *"garak"* is set
  - Set leader flag *"research_gamma_leader"*
  - Remember this as target *"research_gamma_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Idran Moon
  - Remember this globally as target *"idran_moon_location"*

## Options (2)

1. Approve the Mission.
2. Reject the Mission.

## Option 1 of 2: Approve the Mission.

Button text key: `STH_dominion_story.233.a`

### Effects

- Tiny Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Gamma Quadrant Expedition
  - Location: Event Target:Idran Moon Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Gamma Quadrant Expedition
    - Location: Event Target:Idran Moon Location

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

## Option 2 of 2: Reject the Mission.

Button text key: `STH_dominion_story.233.b`

### Effects

- ***Behind the scenes:***
  - **Target "the dominion":**
    - Trigger event [STH_dominion_story.234](https://www.stnewhorizons.org/ai/events/STH_dominion_story.234.md) after 3 days

### Triggers events

- [No sign of the Alpha Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.234.md) (`STH_dominion_story.234`)

## Triggered By (1)

Events that fire this event:

- [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`) - via option 1 "Plan the trap."

## Triggers (1)

Events this event fires:

- [No sign of the Alpha Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.234.md) (`STH_dominion_story.234`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [New data from the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.233.md) (`STH_dominion_story.233`) <- **this event**

## Flags set by this event

`dominionTrapCountry`, `research_gamma_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Incursion into the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_dominion_story.201`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.201](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Incursion into the Gamma Quadrant (text key `STH_dominion_story.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Wise Founder, we have picked up long range sightings of vessels from the Alpha Quadrant coming through the wormhole anomaly in the Idran System. These advances bring them closer to Dominion held territory , it appears they are unaware that we are observing their movements.Our Jem'Hadar forces could launch a number of tactical strikes against these ships and spread the warning that the Gamma Quadrant is out of bounds.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Options (3)

1. Target the vessels.
2. Wait for another target.
3. They pose no threat to the Dominion.

## Option 1 of 3: Target the vessels.

Button text key: `STH_dominion_story.201.a`

### Effects

- Large Fixed Influence Reward: **yes**
- **THIS:**
  - **The owner:**
    - Set country flag *"dominionTarget"*
    - Set country flag *"1"* (60 days)
- Trigger event [STH_dominion_story.202](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) after 900 days (random delay up to 180 days)
- Set country flag *"wormhole_target_set"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionTarget"* is set
  - Remember this as target *"dominionTarget"*
- Apply opinion modifier *"opinion_insult"* towards Target "dominionTarget"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x20)** if
  - **FROM -> Owner:**
    - Is player-controlled
- **More likely (x20)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Review Incursion Policy](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) (`STH_dominion_story.202`)

### Flags set

`dominionTarget`, `wormhole_target_set`

## Option 2 of 3: Wait for another target.

Button text key: `STH_dominion_story.201.b`

### Effects

- Remove global flag *"sth_gamma_quadrant_1"*

## Option 3 of 3: They pose no threat to the Dominion.

Button text key: `STH_dominion_story.201.c`

### Effects

- Trigger event [STH_dominion_story.202](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) after 900 days (random delay up to 180 days)

### Triggers events

- [Review Incursion Policy](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) (`STH_dominion_story.202`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Trigger event [STH_dominion_story.232](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) after 720 days (random delay up to 180 days)

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Review Incursion Policy](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) (`STH_dominion_story.202`) - from option 1, option 3
- [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`) <- **this event**

## Flags set by this event

`dominionTarget`, `wormhole_target_set`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

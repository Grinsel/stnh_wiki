# Tal Shiar Report

- **Type:** Event
- **ID:** `STH_dominion_story.230`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.230](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.230)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Tal Shiar Report (text key `STH_dominion_story.230.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Praetor, our spies monitoring activity in the Gamma Quadrant are growing increasingly concerned about the rising threat of the Dominion and their Founder masters. Their activities and the potential threat they now pose to the Alpha and Beta Quadrants cannot be ignored, we should offer \[dominionTarget.GetName\] one of our cloaking techs to better allow them to investigate the threat.

This also serves the purpose of providing the Dominion with a focus outside of the Star Empire...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionTarget"* is set
  - Remember this as target *"dominionTarget"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has trait **Tal Shiar Operative**
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"trul"* is set
  - Set leader flag *"romulan_gamma_leader"*
  - Remember this as target *"romulan_gamma_leader"*

## Options (3)

1. What does the mean.
2. Support the plan.
3. Reject the plan.

## Option 1 of 3: What does the mean.

Button text key: `STH_dominion_story.230.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Giving them these cloaking devices will allow us to gain more information on the Founders, and a new target should they fail.

## Option 2 of 3: Support the plan.

Button text key: `STH_dominion_story.230.b`

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_dominion_story.231](https://www.stnewhorizons.org/ai/events/STH_dominion_story.231.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Support from the Romulans](https://www.stnewhorizons.org/ai/events/STH_dominion_story.231.md) (`STH_dominion_story.231`)

## Option 3 of 3: Reject the plan.

Button text key: `STH_dominion_story.230.c`

## Triggered By (5)

Events that fire this event:

- [The Dominion behind the attacks](https://www.stnewhorizons.org/ai/events/STH_dominion_story.211.md) (`STH_dominion_story.211`) - via option 1 "Inform the Dominion these attacks will not be tolerated.", option 2 "Make no further gestures towards the Dominion.", option 3 "Promise to stay out of the Gamma Quadrant."
- [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`) - via its own effects (not a specific option)
- [The Search](https://www.stnewhorizons.org/ai/events/STH_dominion_story.245.md) (`STH_dominion_story.245`) - via its own effects (not a specific option)
- [The Search](https://www.stnewhorizons.org/ai/events/STH_dominion_story.248.md) (`STH_dominion_story.248`) - via option 1 "A cowardly act."
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`) - via option 2 "We shall keep an eye on you.", option 3 "We do not believe your lies!"

## Triggers (1)

Events this event fires:

- [Support from the Romulans](https://www.stnewhorizons.org/ai/events/STH_dominion_story.231.md) (`STH_dominion_story.231`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`) <- **this event**

## Flags set by this event

`romulan_gamma_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

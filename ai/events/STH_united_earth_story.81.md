# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.81`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.81](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseNorthStar2` ([image](https://www.stnewhorizons.org/pictures/northStar2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

\[Root.GetCaptainTitle\] \[xindi_probe_leader.GetName\] has spent several days infiltrating the primitive civilisation. Learning that the Humans in the colony were brought to the world centuries ago by a race called the Skagarans who they subsequently overthrew, the \[Root.GetCaptainTitle\] is troubled to learn that the surviving Skagarans now live in conditions little better than slavery.

Worse, the colony appears to be on the brink of a race war that coupled with several years of poor harvests could destroy the viability of both populations.

## Options (3)

1. Quietly try to intervene.
2. Reveal the \[Root.GetName\] to the population.
3. We must not intervene. Back to the mission.

## Option 1 of 3: Quietly try to intervene.

Button text key: `STH_united_earth_story.81.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_united_earth_story.82](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.82.md)
    - **75:**
      - **Modifier:**
        - `factor = 1000`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_united_earth_story.83](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.83.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.82.md) (`STH_united_earth_story.82`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.83.md) (`STH_united_earth_story.83`)

## Option 2 of 3: Reveal the \[Root.GetName\] to the population.

Button text key: `STH_united_earth_story.81.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_united_earth_story.84](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md)
    - **25:**
      - **Modifier:**
        - `factor = 10000`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_united_earth_story.85](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.85.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md) (`STH_united_earth_story.84`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.85.md) (`STH_united_earth_story.85`)

## Option 3 of 3: We must not intervene. Back to the mission.

Button text key: `STH_united_earth_story.81.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarDoNothing"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarDoNothing`

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`) - via option 1 "Send a landing party."

## Triggers (5)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - from option 3
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.82.md) (`STH_united_earth_story.82`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.83.md) (`STH_united_earth_story.83`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md) (`STH_united_earth_story.84`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.85.md) (`STH_united_earth_story.85`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`) <- **this event**

## Flags set by this event

`northStarDoNothing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.80`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.80](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseNorthStar1` ([image](https://www.stnewhorizons.org/pictures/northStar1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Intermittent subspace readings have led \[Root.GetCaptainTitle\] \[xindi_probe_leader.GetName\] to a planet orbiting a small K class star.

Astonishingly, the planet is inhabited by what appears to be several thousand Humans and a smaller number of unknown aliens in five small towns. Architecture and farming methods are consistent with those used in the late 19th century North American West.

## Options (2)

1. Send a landing party.
2. The mission comes first.

## Option 1 of 2: Send a landing party.

Button text key: `STH_united_earth_story.80.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.81](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) after 7 days
  - Set global flag *"northStarSpawns"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`)

### Flags set

`northStarSpawns`

## Option 2 of 2: The mission comes first.

Button text key: `STH_united_earth_story.80.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarDoNothing"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarDoNothing`

## Triggered By (3)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md) (`STH_united_earth_story.37`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 10.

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
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`) <- **this event**

## Flags set by this event

`northStarDoNothing`, `northStarSpawns`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

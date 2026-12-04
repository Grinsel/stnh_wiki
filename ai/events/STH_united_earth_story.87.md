# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.87`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.87](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.87)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.87.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseNorthStar2` ([image](https://www.stnewhorizons.org/pictures/northStar2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

With both Skagaran and \[Root.GetSpeciesName\] communities on better terms, the future of the colony can now be discussed.

While \[Root.GetCaptainTitle\] \[xindi_probe_leader.GetName\] must emphasise that future contact from the \[Root.GetName\] is dependent on the success of the Enterprise's mission, a number of options are available.

Both communities can be relocated to other more habitable \[Root.GetName\] worlds. Alternatively the \[Root.GetSpeciesName\] population can be resettled on a \[Root.GetSpeciesName\] world. The preferred option for many however is the continued settlement of the world, which most have now christened North Star after the largest settlement, with support from the \[Root.GetName\].

## Options (3)

1. Offer to relocate both communities.
2. Offer to relocate the Human population.
3. Offer to support the colony's independent development.

## Option 1 of 3: Offer to relocate both communities.

Button text key: `STH_united_earth_story.87.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarRelocateBoth"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarRelocateBoth`

## Option 2 of 3: Offer to relocate the Human population.

Button text key: `STH_united_earth_story.87.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarRelocateHumans"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarRelocateHumans`

## Option 3 of 3: Offer to support the colony's independent development.

Button text key: `STH_united_earth_story.87.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarSupportColony"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarSupportColony`

## Triggered By (2)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.85.md) (`STH_united_earth_story.85`) - via option 1 "Discuss the future of the settlement."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.86.md) (`STH_united_earth_story.86`) - via option 1 "Discuss the future of the settlement."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - from option 1, option 2, option 3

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
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.87.md) (`STH_united_earth_story.87`) <- **this event**

## Flags set by this event

`northStarRelocateBoth`, `northStarRelocateHumans`, `northStarSupportColony`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

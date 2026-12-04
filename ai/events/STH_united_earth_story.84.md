# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.84`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.84](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.84)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.84.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseNorthStar4` ([image](https://www.stnewhorizons.org/pictures/northStar4.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Landing several Enterprise shuttlepods in the centre of the largest settlement North Star, \[Root.GetCaptainTitle\] \[xindi_probe_leader.GetName\] shocked the colonists by attempting to explain to the presence of the Enterprise and their centuries of missed history, in an effort to unite both the Skagaran and Human community behind the promise of future technological support.

Despite \[xindi_probe_leader.GetHerHis\] best efforts the attempt has failed, provoking further conflict between both communities who see the Enterprise as a tool to further the aims of the other.

As the violence spirals out of control, it appears that several Skagarans have discovered a cache of antimatter weapons from the starship that first colonised the world centuries ago.

Accepting \[xindi_probe_leader.GetHerHis\] intervention has failed, \[Root.GetCaptainTitle\] \[xindi_probe_leader.GetName\] orders the Enterprise to resume its mission in the Expanse, leaving the colony to its fate.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_united_earth_story.84.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 45 days (random delay up to 10 days)
  - Set global flag *"northStarRaceWar"*

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)

### Flags set

`northStarRaceWar`

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`) - via option 2 "Reveal the \[Root.GetName\] to the population."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - from option 1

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
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md) (`STH_united_earth_story.84`) <- **this event**

## Flags set by this event

`northStarRaceWar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

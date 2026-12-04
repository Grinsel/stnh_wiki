# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.30`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseXindus1` ([image](https://www.stnewhorizons.org/pictures/expanseXindus1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

We have arrived at the coordinates of the Xindi home system, however no habitable worlds can be detected. Instead an enormous asteroid field fills the star's habitable zone.

Using predictive modeling, the Science Officer is able to confirm that the asteroid field came from a single world between 150 and 200 years ago. Material analysis of the field indicates the presence of advanced compounds that indicate the presence of a warp-faring culture.

If this is the Xindi homeworld, it has been broken for a long time.

Captain \[xindi_probe_leader.GetName\] orders a return to the original Expanse search pattern.

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_united_earth_story.30.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.31](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) after 90 days (random delay up to 10 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)

## Triggered By (3)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`) - via option 1 "Set a course for the Xindi homeworld."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.18.md) (`STH_united_earth_story.18`) - via option 1 "Set a course for the Xindi homeworld."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md) (`STH_united_earth_story.19`) - via option 1 "Set a course for the Xindi homeworld."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

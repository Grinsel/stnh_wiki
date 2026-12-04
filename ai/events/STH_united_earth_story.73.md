# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.73`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.73](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseHatchery3` ([image](https://www.stnewhorizons.org/pictures/expanseHatchery3.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Investigating the ruins of the Insectoid ship confirm that no technology of value survived whatever catastrophe occurred. As the away team prepares to return to the Enterprise Captain \[xindi_probe_leader.GetName\] makes a startling discovery - a chamber filled with Xindi-Insectoid eggs, the majority of which remain intact.

After several hours the Captain begins to exhibit strange behaviour, diverting resources from the Enterprise to efforts to restore the Insectoid ship on the surface, and obsessing over protecting the eggs.

The ship's doctor believes that the Captain has been affected by a pheromone compound on the eggs.

## Options (2)

1. Sedate Captain and destroy the hatchery.
2. Research a cure.

## Option 1 of 2: Sedate Captain and destroy the hatchery.

Button text key: `STH_united_earth_story.73.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"expanseHatcheryDestroyed"*
  - Trigger event [STH_united_earth_story.74](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md) (`STH_united_earth_story.74`)

### Flags set

`expanseHatcheryDestroyed`

## Option 2 of 2: Research a cure.

Button text key: `STH_united_earth_story.73.b`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: at least 100

### Effects

- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.75](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 100

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md) (`STH_united_earth_story.75`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`) - via option 3 "Investigate the wreckage."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md) (`STH_united_earth_story.74`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md) (`STH_united_earth_story.75`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 15.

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
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`) <- **this event**

## Flags set by this event

`expanseHatcheryDestroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

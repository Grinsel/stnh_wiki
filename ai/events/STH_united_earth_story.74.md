# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.74`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.74](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.74)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.74.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseHatchery4` ([image](https://www.stnewhorizons.org/pictures/expanseHatchery4.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Medics on the surface sedate Captain \[xindi_probe_leader.GetName\] and bring \[xindi_probe_leader.GetHerHim\] back to the ship. With all crew aboard, the Tactical Officer targets the Xindi-Insectoid vessel's wreckage on the surface and launches a torpedo. Moments later the viewscreen's image of the surface brightens with the blast, and the First Officer orders the Enterprise to continue the search for the Xindi weapon.

It takes several days for Captain \[xindi_probe_leader.GetName\] to recover from the effects of the pheromones, and while \[xindi_probe_leader.GetSheHe\] accepts \[xindi_probe_leader.GetHerHis\] judgement was impaired, \[xindi_probe_leader.GetSheHe\] still notes in the log that the destruction of the hatchery was a step too far.

**Condition** (this text is used if):

- Country flag *"expanseDegraAbandoned"* is set

## Description variant 2 of 2

Medics on the surface sedate Captain \[xindi_probe_leader.GetName\] and bring \[xindi_probe_leader.GetHerHim\] back to the ship. With all crew aboard, the Tactical Officer targets the Xindi-Insectoid vessel's wreckage on the surface and launches a torpedo. Moments later the viewscreen's image of the surface brightens with the blast, and the First Officer orders the Enterprise to continue on to the location of the Xindi weapon.

It takes several days for Captain \[xindi_probe_leader.GetName\] to recover from the effects of the pheromones, and while \[xindi_probe_leader.GetSheHe\] accepts \[xindi_probe_leader.GetHerHis\] judgement was impaired, \[xindi_probe_leader.GetSheHe\] still notes in the log that the destruction of the hatchery was a step too far.

**Condition** (this text is used if):

- Country flag *"expanseDegraPersuaded"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_united_earth_story.74.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"expanseDegraPersuaded"* is set
  - **Then do:**
    - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) after 30 days (random delay up to 5 days)
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.50](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) after 90 days (random delay up to 15 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`) - via option 1 "Sedate Captain and destroy the hatchery."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`) - from option 1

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
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md) (`STH_united_earth_story.74`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

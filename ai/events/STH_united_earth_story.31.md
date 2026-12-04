# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.31`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseSeleya1` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

The Enterprise has detected a Vulcan distress signal being transmitted from a nearby asteroid field. On inspection the vessel - the Seleya - is heavily damaged and not responding to hails. Boarding the vessel, Captain \[xindi_probe_leader.GetName\] leads a team to make contact with the crew and attempt to effect repairs.

Deep in the Vulcan ship, several Vulcan crew members in a frenzied state ambush \[xindi_probe_leader.GetName\]'s team, forcing them to take refuge in the Seleya's control room. Analysing the bio readings from a Vulcan officer stunned unconscious reveals the psychotic effect has been caused by exposure to Trellium-D which pervades the asteroid field.

## Options (2)

1. Use MACOs to rescue the away team.
2. Investigate a possible cure.

## Option 1 of 2: Use MACOs to rescue the away team.

Button text key: `STH_united_earth_story.31.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.32](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)

## Option 2 of 2: Investigate a possible cure.

Button text key: `STH_united_earth_story.31.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 149

### Effects

- Gain Energy Credits -150
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1000`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_united_earth_story.33](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md)
    - **50:**
      - Trigger event [STH_united_earth_story.34](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.34.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md) (`STH_united_earth_story.33`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.34.md) (`STH_united_earth_story.34`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`) - via option 1 "Acknowledged."

## Triggers (3)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md) (`STH_united_earth_story.33`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.34.md) (`STH_united_earth_story.34`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

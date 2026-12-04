# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.701`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.701](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.701)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.701.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[Root.GetRulerTitle\], my name is \[scientist.GetName\] and my team have developed a number of interesting research candidates for your approval.

Now, it must be stressed that these carry an element of risk... however given the precarious situation the \[Root.GetName\] has found itself in, such risks may be necessary.

Both projects involve a recent discovery - the mycelial network.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"paulstahmets"* is set
  - Remember this as target *"scientist"*

## Options (5)

1. Mycelial Network?
2. Research the drive system. (Military Version)
3. Research the drive system. (Science Version)
4. Research the reactor system.
5. Some research is too dangerous.

## Option 1 of 5: Mycelial Network?

Button text key: `STH_federation_story.701.a`

### Effects

- **Response text:** The mycelial network is a discrete subspace domain containing the mycelium, or roots, of the fungus Prototaxites Stellaviatori. The network can be conceptualized as a vast microscopic web, an intergalactic ecosystem, or an infinite number of roads leading everywhere. We believe this technology can be applied to create either a new form of spatial transportation, or else a power reactor of enormous potential.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Research the drive system. (Military Version)

Button text key: `STH_federation_story.701.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.800](https://www.stnewhorizons.org/ai/events/STH_federation_story.800.md) after 5 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.800.md) (`STH_federation_story.800`)

## Option 3 of 5: Research the drive system. (Science Version)

Button text key: `STH_federation_story.701.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.799](https://www.stnewhorizons.org/ai/events/STH_federation_story.799.md) after 5 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.799.md) (`STH_federation_story.799`)

## Option 4 of 5: Research the reactor system.

Button text key: `STH_federation_story.701.c`

### Requires

The option can only be picked if:

- *Never*

## Option 5 of 5: Some research is too dangerous.

Button text key: `STH_federation_story.701.d`

### Effects

- Set country flag *"discovery_built"*

### Flags set

`discovery_built`

## Triggered By (2)

Events that fire this event:

- [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`) - via option 1 "Fund the projects."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) - via option 2 "USS Discovery NCC-1031."

## Triggers (2)

Events this event fires:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.799.md) (`STH_federation_story.799`) - from option 3
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.800.md) (`STH_federation_story.800`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`) <- **this event**

## Flags set by this event

`discovery_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

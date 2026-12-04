# Desperate Times

- **Type:** Event
- **ID:** `STH_federation_story.700`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.700](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.700)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Desperate Times (text key `STH_federation_story.700.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Recent defeats have left the \[Root.GetName\] vulnerable. Many politicians and an increasing portion of the admiralty are pushing \[Root.GetRulerTitle\] \[Root.GetRulerName\] to abandon \[Root.Leader.GetHerHis\] opposition to some of Starfleet's more dangerous research avenues in order to secure the future security of the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"mycelial_discovery"* is set
- Are Story Events Allowed: **yes**
- Discovery Era: OR Original Series Era: OR Wrath Of Khan Era:
- Has researched **Advanced Cruiser Blueprints**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"mycelial_discovery"*

## Options (4)

1. Fund the projects.
2. Fund the projects.
3. Some research is too dangerous. (Military version)
4. Some research is too dangerous. (Science version)

## Option 1 of 4: Fund the projects.

Button text key: `STH_federation_story.700.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set

### Effects

- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_federation_story.701](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) after 360 days (random delay up to 90 days)

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)

## Option 2 of 4: Fund the projects.

Button text key: `STH_federation_story.700.a`

### Shows if

The option is only shown if:

- Country flag *"confederacy_of_earth"* is set

### Effects

- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_federation_story.702](https://www.stnewhorizons.org/ai/events/STH_federation_story.702.md) after 360 days (random delay up to 90 days)

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.702.md) (`STH_federation_story.702`)

## Option 3 of 4: Some research is too dangerous. (Military version)

Button text key: `STH_federation_story.700.b`

### Effects

- ***Behind the scenes:***
  - **For every owned planet:**
    - Apply modifier **"Militarism is growing on this world, and citizens shun our governance. Governing Attraction: -30%"** for 3000 days
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set
  - **Then do:**
    - Trigger event [STH_shipyards.502](https://www.stnewhorizons.org/ai/events/STH_shipyards.502.md) after 90 days (random delay up to 30 days)

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.502.md) (`STH_shipyards.502`)

## Option 4 of 4: Some research is too dangerous. (Science version)

Button text key: `STH_federation_story.700.c`

### Effects

- ***Behind the scenes:***
  - **For every owned planet:**
    - Apply modifier **"Militarism is growing on this world, and citizens shun our governance. Governing Attraction: -30%"** for 3000 days
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set
  - **Then do:**
    - Trigger event [STH_shipyards.534](https://www.stnewhorizons.org/ai/events/STH_shipyards.534.md) after 90 days (random delay up to 30 days)

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.534.md) (`STH_shipyards.534`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.811`](https://www.stnewhorizons.org/ai/events/STH_federation_story.811.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`) - from option 1
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.702.md) (`STH_federation_story.702`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.502.md) (`STH_shipyards.502`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.534.md) (`STH_shipyards.534`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)
- depth 7: [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`) <- **this event**

## Flags set by this event

`mycelial_discovery`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

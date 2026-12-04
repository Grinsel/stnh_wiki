# Asteroid Destroyed

- **Type:** Event
- **ID:** `observation.7`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.7](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Asteroid Destroyed (text key `observation.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `observation_events.txt`

## Description

The asteroid that was heading towards \[pre_ftl_planet.GetName\] has been destroyed before it could reach the \[pre_ftl_planet.GetPlanetHabitat\]'s surface. What fragments reached the atmosphere burned up safely before they could cause any harm.

Aside from having witnessed what must have been a spectacular meteor shower, the \[GetPreFTLLower\] aliens of the \[pre_ftl_country.GetName\] have no idea how close to extinction they just came...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"observation_post_owner"*

## Options (1)

1. Nor will they.

## Option 1 of 1: Nor will they.

Button text key: `observation.7.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 12`
  - `min = 150`
  - `max = 2000`
- **Target "pre ftl country":**
  - +5 Add Awareness
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## Triggered By (1)

Events that fire this event:

- [`observation.6`](https://www.stnewhorizons.org/ai/events/observation.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`observation.6`](https://www.stnewhorizons.org/ai/events/observation.6.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.6`](https://www.stnewhorizons.org/ai/events/observation.6.md)
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.7.md) (`observation.7`) <- **this event**
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.8.md) (`observation.8`)
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.9.md) (`observation.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

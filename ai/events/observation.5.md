# Observation Post Destroyed

- **Type:** Event
- **ID:** `observation.5`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.5](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Observation Post Destroyed (text key `observation.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_asteroid_approaching_planet` ([image](https://www.stnewhorizons.org/pictures/asteroid_approaching_planet.webp))
- **Source file:** `observation_events.txt`

## Description

The researchers on our Observation Post over \[pre_ftl_planet.GetName\] used the station's orbital thrusters to maneuver it on a direct collision course with the incoming asteroid. Their sacrifice deflected the asteroid safely away from the \[pre_ftl_planet.GetPlanetHabitat\], but there were no survivors on the outpost.

Evidently they could not bear to watch the extinction of the civilization they had spent their careers studying.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"asteroid_sighted_pre_ftl_country"*
- **Target "pre ftl planet":**
  - Remove planet flag *"asteroid_sighted_planet"*
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **Observation Outpost:**
    - Set Event Locked: **no**
- Remember this as target *"observation_post_owner"*

## Options (1)

1. A blow to science!

## Option 1 of 1: A blow to science!

Button text key: `observation.5.a`

### Effects

- **Target "pre ftl country":**
  - +5 Add Awareness
- **Target "pre ftl planet":**
  - **Observation Outpost:**
    - Dismantle: **yes**
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## Triggered By (1)

Events that fire this event:

- [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md)
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`)
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`)
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md)
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`) <- **this event**
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

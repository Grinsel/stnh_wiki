# Asteroid Diverted

- **Type:** Event
- **ID:** `observation.10`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.10](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Asteroid Diverted (text key `observation.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `observation_events.txt`

## Description

In a last-ditch effort to save \[pre_ftl_planet.GetName\], the \[pre_ftl_country.GetName\] launched several nuclear missiles at the asteroid. Although these missiles were insufficient to destroy it, in a remarkable display of orbital mechanics, the \[GetPreFTLLowerPlural\] on \[pre_ftl_planet.GetName\] have successfully diverted the asteroid off-course.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"asteroid_sighted_pre_ftl_country"*
- **Target "pre ftl planet":**
  - Remove planet flag *"asteroid_sighted_planet"*
  - **Observation Outpost:**
    - Set Event Locked: **no**
- Set country flag *"physics_insights"*
- **Set Predictive Observation Insight:**
  - +10 VALUE

## Options (1)

1. Remarkable!

## Option 1 of 1: Remarkable!

Button text key: `observation.10.a`

**Tooltip:** *\[pre_ftl_country.GetName\] gains: +25% Technological Progression for 24 months.* (key `observation.10.a.tt`)

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **Target "pre ftl country":**
  - +10 Add Awareness
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
      - **Set Timed Situation Flag:**
        - Flag: Successful Asteroid Interception
        - `days = 720`

## Triggered By (1)

Events that fire this event:

- [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md)
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`)
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`) <- **this event**
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md)
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`)
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`)

## Flags set by this event

`physics_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

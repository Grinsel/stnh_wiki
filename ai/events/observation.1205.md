# \[pre_ftl_planet.GetName\]: Implants Embraced

- **Type:** Event
- **ID:** `observation.1205`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1205](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Implants Embraced (text key `observation.1205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `observation_events.txt`

## Description

The \[pre_ftl_country.GetSpeciesName\] on \[pre_ftl_planet.GetName\] have conducted their own research into the neutral implants we left behind. Somehow the \[GetPreFTLLower\] researchers have managed to engineer cybernetics far more compatible with \[pre_ftl_country.GetSpeciesName\] biology than we were capable of.

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl country":**
  - Has Pre Ftl Age: Early Space Age

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **The capital planet -> Observation Outpost:**
    - Set Event Locked: **no**

## Options (1)

1. Remarkable!

## Option 1 of 1: Remarkable!

Button text key: `observation.1205.a`

**Tooltip:** *The \[pre_ftl_country.GetSpeciesName\] have embraced Cybernetics.* (key `observation.1205.tt`)

### Effects

- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Complete Special Project:**
      - Type: The Flesh is Weak

## Triggered By (1)

Events that fire this event:

- [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`)
- depth 2: [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`) <- **this event**
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

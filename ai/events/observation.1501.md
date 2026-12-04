# Research Proposal

- **Type:** Event
- **ID:** `observation.1501`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1501](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Research Proposal (text key `observation.1501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `observation_events.txt`

## Description

Our scientists on the Observation Post above \[pre_ftl_planet.GetName\] have requested a Science Ship to help them gather specimens from the \[pre_ftl_planet.GetPlanetHabitat\]'s surface. For the purpose of research, they would like to covertly abduct some of the \[GetPreFTLLowerPlural\] and perform tests on them. They will then be safely returned to the surface with their memories erased.

## Options (2)

1. It will help us understand them better.
2. No, we should leave them alone.

## Option 1 of 2: It will help us understand them better.

Button text key: `observation.1501.a`

**Tooltip:** *We cannot reveal ourselves until these events conclude.* (key `cannot_reveal_tt`)

### Effects

- **Enable special project:**
  - Name: Probe Aliens
  - Location: Event Target:Pre Ftl Planet
  - Owner: Root
- ***Behind the scenes:***
  - **Target "pre ftl planet.observation outpost":**
    - Set Event Locked: **yes**

## Option 2 of 2: No, we should leave them alone.

Button text key: `observation.1501.b`

### Effects

- **Target "pre ftl planet.observation outpost":**
  - *Passive Observation will now produce +2 Unity $t$Will be locked to $mission_passive_observation$!*
  - Set Mission: Passive Observation
- ***Behind the scenes:***
  - **Target "pre ftl planet.observation outpost":**
    - Set fleet flag *"denied_probing"*
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

### Flags set

`denied_probing`

## Triggered By (1)

Events that fire this event:

- [`observation.1500`](https://www.stnewhorizons.org/ai/events/observation.1500.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.1500`](https://www.stnewhorizons.org/ai/events/observation.1500.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1500`](https://www.stnewhorizons.org/ai/events/observation.1500.md)
- depth 1: [Research Proposal](https://www.stnewhorizons.org/ai/events/observation.1501.md) (`observation.1501`) <- **this event**

## Flags set by this event

`denied_probing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

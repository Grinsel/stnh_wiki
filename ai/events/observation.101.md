# Missing Scientist

- **Type:** Event
- **ID:** `observation.101`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.101](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Missing Scientist (text key `observation.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `observation_events.txt`

## Description

One of the scientists working at the Observation Post orbiting \[pre_ftl_planet.GetName\] has been reported missing. \[missing_scientist.GetHeSheCap\] \[missing_scientist.GetWasWere\] taking part in a covert mission to collect plant samples from the \[pre_ftl_planet.GetPlanetHabitat\]'s surface, but did not return to the shuttle with the rest of \[missing_scientist.GetHisHer\] team.

We have been conducting a limited search so as not to alert the \[GetPreFTLLowerPlural\], but so far without success.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Main Species
  - Name:
- **The newly created leader:**
  - Exile leader as: missing_scientist
  - Remember this as target *"missing_scientist"*
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**

## Options (1)

1. Keep up the search.

## Option 1 of 1: Keep up the search.

Button text key: `observation.101.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [observation.102](https://www.stnewhorizons.org/ai/events/observation.102.md) after 10 days (random delay up to 5 days)
    - **75:**
      - Trigger event [observation.103](https://www.stnewhorizons.org/ai/events/observation.103.md) after 900 days (random delay up to 1800 days)
      - Set country flag *"missing_scientist_chain"*

### Triggers events

- [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)

### Flags set

`missing_scientist_chain`

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`) - from option 1
- [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md)
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`) <- **this event**
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`)

## Flags set by this event

`missing_scientist_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Shuttle Crash on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.201`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.201](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Shuttle Crash on \[pre_ftl_planet.GetName\] (text key `observation.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

During a clandestine mission to the surface of \[pre_ftl_planet.GetName\], one of our shuttles was intercepted by a squadron of atmospheric fighters belonging to a local nation state. A lucky missile hit disabled the shuttle's engines, and it crashed in a remote wilderness.

We need to act fast if we are to evacuate any survivors before the \[GetPreFTLLowerPlural\] reach the crash site. All evidence of our presence must be removed!

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

During a clandestine mission to the surface of \[pre_ftl_planet.GetName\], one of our shuttles was intercepted by a squadron of atmospheric fighters belonging to an unidentified mind. A lucky missile hit disabled the shuttle's engines, and it crashed in a remote wilderness.

We need to act fast if we are to evacuate any survivors before the \[GetPreFTLLowerPlural\] reach the crash site. All evidence of our presence must be removed!

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

Shuttle XB-23-968H, inbound for covert observation mission V45-BM on \[pre_ftl_planet.GetName\] has reported critical failure after being intercepted by a squadron of atmospheric fighters, belonging to an unidentified local nation state. We have tracked its location to an uninhabited region.

All autonomous drones must be evacuated, and all evidence of our presence removed before any \[GetPreFTLLowerPlural\] reach the crash site.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

Our shuttle, inbound for a covert observation mission on \[pre_ftl_planet.GetName\] has reported a critical failure after being intercepted by a squadron of atmospheric fighters. We have tracked its location to an uninhabited region.

All autonomous \[GetIndividualNamePlural\] must be evacuated, and all evidence of our presence removed before any \[GetPreFTLLowerPlural\] reach the crash site..

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**
- Remember this as target *"observation_post_owner"*

## Options (1)

1. Time is short.

## Option 1 of 1: Time is short.

Button text key: `observation.201.a`

### Effects

- **Enable special project:**
  - Name: Rescue Shuttle Survivors
  - Location: Event Target:Pre Ftl Planet
  - Owner: Root
- **Target "pre ftl country":**
  - +30 Add Awareness
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.200`](https://www.stnewhorizons.org/ai/events/observation.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.200`](https://www.stnewhorizons.org/ai/events/observation.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.200`](https://www.stnewhorizons.org/ai/events/observation.200.md)
- depth 1: [Shuttle Crash on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.201.md) (`observation.201`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

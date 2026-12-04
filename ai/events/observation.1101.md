# \[pre_ftl_planet.GetName\]: Anti-Alien Task Force

- **Type:** Event
- **ID:** `observation.1101`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1101](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Anti-Alien Task Force (text key `observation.1101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `observation_events.txt`

## Description

In an apparent response to our operations on their \[GetPreFTLLower\] world, many of the \[pre_ftl_country.GetSpeciesName\] nation states on \[pre_ftl_planet.GetName\] have momentarily put aside their squabbling to form a new supranational military organization.

According to local media, this task force has been charged with defending their \[pre_ftl_planet.GetPlanetHabitat\] from "hostile activities perpetrated by an unknown alien agency against the \[pre_ftl_country.GetSpeciesName\] species as a whole."

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**
- Remember this as target *"observation_post_owner"*

## Options (1)

1. Disconcerting.

## Option 1 of 1: Disconcerting.

Button text key: `DISCONCERTING`

### Effects

- **Target "pre ftl country":**
  - **Depending on:**
    - Trigger: Current Awareness Level
    - **Medium:**
      - +20 Add Awareness
    - **High:**
      - +10 Add Awareness
- ***Behind the scenes:***
  - Trigger event [observation.1102](https://www.stnewhorizons.org/ai/events/observation.1102.md) after 900 days (random delay up to 1800 days)
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

### Triggers events

- [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`)

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`) <- **this event**
- depth 2: [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`)
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

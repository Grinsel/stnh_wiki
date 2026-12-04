# \[pre_ftl_planet.GetName\]: Implant Malfunctions

- **Type:** Event
- **ID:** `observation.1201`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1201](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Implant Malfunctions (text key `observation.1201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `observation_events.txt`

## Description

As part of our observation efforts on \[pre_ftl_planet.GetName\], abduction teams have surgically installed brain implants on a number of \[pre_ftl_country.GetSpeciesName\] test subjects to track them and monitor their behavior. Unfortunately, due to a manufacturing flaw many of these implants have malfunctioned, and are now having an... adverse effect on the behavior of our subjects.

There have been a number of suicides, and at least three episodes of violent hysteria. The \[root.GetResearcherPlural\] on our Observation Post have requested assistance in rounding up the remaining subjects and removing their implants before there are any more incidents.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**
- Remember this as target *"observation_post_owner"*

## Options (2)

1. We need to clean up this mess.
2. It is not our problem.

## Option 1 of 2: We need to clean up this mess.

Button text key: `observation.1201.a`

### Effects

- **Target "pre ftl planet":**
  - **Enable special project:**
    - Name: Remove Malfunctioning Implants
    - Location: This
    - Owner: Root

## Option 2 of 2: It is not our problem.

Button text key: `observation.1201.b`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Medium Fixed Influence Reward: **yes**
- **Target "pre ftl planet":**
  - **Repeat while:**
    - `count = 2`
    - **Weighted Random Owned Pop Group:**
      - Kill Single Pop: **yes**
- ***Behind the scenes:***
  - Trigger event [observation.1204](https://www.stnewhorizons.org/ai/events/observation.1204.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`) <- **this event**
- depth 2: [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

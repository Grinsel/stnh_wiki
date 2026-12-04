# Abduction Proposal

- **Type:** Event
- **ID:** `observation.1001`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1001](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Abduction Proposal (text key `observation.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `observation_events.txt`

## Description

We have identified a scientist among the \[owner.GetPreFTLLower\] \[pre_ftl_country.GetSpeciesNamePlural\] on \[pre_ftl_planet.GetName\] that shows great promise. \[abducted_scientist.GetHisHerCap\] brilliant research is far ahead of \[abducted_scientist.GetHisHer\] peers, and parts of it is revolutionary even by our standards.

Though \[abducted_scientist.GetHisHer\] work is certainly increasing the technological progress of the \[pre_ftl_country.GetSpeciesNamePlural\], \[abducted_scientist.GetHisHer\] potential is wasted on their \[owner.GetPreFTLLower\] civilization. In our advanced labs \[abducted_scientist.GetHeShe\] would have an opportunity to do some real science.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:Pre Ftl Country.Species
  - Name: NAME Sobak
  - +6 Skill
  - **Traits:**
    - Trait: Spark of Genius
  - Event Leader: **yes**
- **The newly created leader:**
  - Exile leader as: abducted_scientist
  - Remember this as target *"abducted_scientist"*
  - Remember this globally as target *"abducted_scientist"*
  - *@event_target = true*
  - `pre_ftl_country = true`
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**

## Options (2)

1. Draw up an abduction scenario.
2. \[abducted_scientist.GetHeSheCap\] is still a \[owner.GetPreFTLLower\]. Leave \[abducted_scientist.GetHimHer\] with \[abducted_scientist.GetHisHer\] people.

## Option 1 of 2: Draw up an abduction scenario.

Button text key: `observation.1001.a`

### Effects

- **Enable special project:**
  - Name: Abduct \[GetPreFTLUpper\] Scientist
  - Location: Event Target:Pre Ftl Planet
  - Owner: Root

## Option 2 of 2: \[abducted_scientist.GetHeSheCap\] is still a \[owner.GetPreFTLLower\]. Leave \[abducted_scientist.GetHimHer\] with \[abducted_scientist.GetHisHer\] people.

Button text key: `observation.1001.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [observation.1004](https://www.stnewhorizons.org/ai/events/observation.1004.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [Breakthrough on \[pre_ftl_planet.GetName\]!](https://www.stnewhorizons.org/ai/events/observation.1004.md) (`observation.1004`)

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Breakthrough on \[pre_ftl_planet.GetName\]!](https://www.stnewhorizons.org/ai/events/observation.1004.md) (`observation.1004`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md)
- depth 1: [Abduction Proposal](https://www.stnewhorizons.org/ai/events/observation.1001.md) (`observation.1001`) <- **this event**
- depth 2: [Breakthrough on \[pre_ftl_planet.GetName\]!](https://www.stnewhorizons.org/ai/events/observation.1004.md) (`observation.1004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

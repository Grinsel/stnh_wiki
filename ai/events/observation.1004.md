# Breakthrough on \[pre_ftl_planet.GetName\]!

- **Type:** Event
- **ID:** `observation.1004`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1004](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Breakthrough on \[pre_ftl_planet.GetName\]! (text key `observation.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `observation_events.txt`

## Description

The scientist we first identified on \[pre_ftl_planet.GetName\] has developed into a remarkable talent. \[abducted_scientist.GetHisHer\] unconventional research and sharply analytical mind has rapidly accelerated the technological development of \[pre_ftl_country.GetName\].

## Trigger Conditions

The event can only fire if:

- **Has Relation Flag:**
  - Who: Event Target:Pre Ftl Country
  - Flag: Scientist Abduction
- **Target "pre ftl country":**
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost Owner:**
      - Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **1:**
    - Set country flag *"physics_insights"*
  - **1:**
    - Set country flag *"society_insights"*
  - **1:**
    - Set country flag *"engineering_insights"*
- **Set Predictive Observation Insight:**
  - +30 VALUE
- **Target "pre ftl country":**
  - Set variable *"TechProgressPercentage"* = 10
- Remember this as target *"observation_post_owner"*

## Options (1)

1. Remarkable!

## Option 1 of 1: Remarkable!

Button text key: `observation.1004.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: +\[pre_ftl_country.TechProgressPercentage\]% Technological Progression.* (key `tech_progress_gain_tt`)

### Effects

- **Add Observation Insight Effect:**
  - +30 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Clear Variable: TechProgressPercentage
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - +192 Add Situation Progress
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## Triggered By (1)

Events that fire this event:

- [Abduction Proposal](https://www.stnewhorizons.org/ai/events/observation.1001.md) (`observation.1001`) - via option 2 "\[abducted_scientist.GetHeSheCap\] is still a \[owner.GetPreFTLLower\]. Leave \[abducted_scientist.GetHimHer\] with \[abducted_scientist.GetHisHer\] people."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md)
- depth 1: [Abduction Proposal](https://www.stnewhorizons.org/ai/events/observation.1001.md) (`observation.1001`)
- depth 2: [Breakthrough on \[pre_ftl_planet.GetName\]!](https://www.stnewhorizons.org/ai/events/observation.1004.md) (`observation.1004`) <- **this event**

## Flags set by this event

`engineering_insights`, `physics_insights`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

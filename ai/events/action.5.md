# \[primitive_civ.GetName\] Encountered

- **Type:** Event
- **ID:** `action.5`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.5](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** \[primitive_civ.GetName\] Encountered (text key `action.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `on_action_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

We have detected the presence of a \[GetPreFTLLower\] alien proto-civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. Our probes show that their Neolithic culture has mastered fire and developed a rudimentary spoken language, but we have yet to see any evidence of metallurgy or written communication.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"stone_age"* is set

## Description variant 2 of 6

We have detected the presence of a \[GetPreFTLLower\] alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They appear to be in the later stages of a Bronze Age, having mastered early metalworking. Although most of their population is rural, several large city-states have formed.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"bronze_age"* is set

## Description variant 3 of 6

We have detected the presence of a \[GetPreFTLLower\] alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They have advanced into the equivalent of an Iron Age and are divided into numerous petty kingdoms and empires. Their species has spread across almost the entire surface of the \[primitive_civ.Capital.GetPlanetMoon\].

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"iron_age"* is set

## Description variant 4 of 6

We have detected the presence of a \[GetPreFTLLower\] alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They are presently in what could be considered a Late Medieval Age, with a firm grasp of metallurgy and a feudal society. The printing press is accelerating the spread of knowledge.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"late_medieval_age"* is set

## Description variant 5 of 6

We have detected the presence of a \[GetPreFTLLower\] alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They currently seem to be experiencing the equivalent of a Renaissance, having recently left the Medieval Age behind them. Scientific knowledge is spreading rapidly and the armies of their petty kingdoms are equipped with crude gunpowder-based projectile weapons.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"renaissance_age"* is set

## Description variant 6 of 6

We have detected the presence of a \[GetPreFTLLower\] alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They have entered the early Steam Age, and there is clear evidence that they are beginning to make use of both vehicles and early factories powered by steam engines.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"steam_age"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Target "primitive civ":**
  - **Any one of:**
    - Country flag *"stone_age"* is set
    - Country flag *"bronze_age"* is set
    - Country flag *"iron_age"* is set
    - Country flag *"late_medieval_age"* is set
    - Country flag *"renaissance_age"* is set
    - Country flag *"steam_age"* is set

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - Trigger event [story.6](https://www.stnewhorizons.org/ai/events/story.6.md) after 30 days

### Triggers events

- [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)

## Triggered By (1)

Events that fire this event:

- [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`) <- **this event**
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

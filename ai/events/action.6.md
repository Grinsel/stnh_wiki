# \[primitive_civ.GetName\] Encountered

- **Type:** Event
- **ID:** `action.6`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.6](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** \[primitive_civ.GetName\] Encountered (text key `action.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_primitive_species` ([image](https://www.stnewhorizons.org/pictures/primitive_species.webp))
- **Source file:** `on_action_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have detected the presence of a pre-space civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They are in an early Industrial Age, with electricity and internal combustion engines gradually coming into widespread use.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"industrial_age"* is set

## Description variant 2 of 4

We have detected the presence of a pre-space alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. Atmospheric contaminants and light pollution visible from orbit are consistent with a densely populated Machine Age society. They appear to have mastered air travel, and factories are mass-producing goods in their cities.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"machine_age"* is set

## Description variant 3 of 4

We have detected the presence of a pre-space alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. There is evidence that they have harnessed the power of the atom, and nuclear weapons may be prolific among their many divided nation states. The possibility of a sudden self-inflicted extinction event is high.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"atomic_age"* is set

## Description variant 4 of 4

We have detected the presence of an alien civilization on \[primitive_civ.Capital.GetName\] in the \[primitive_civ.Capital.GetStarName\] system. They appear to be in the Early Space Age, as evidenced by the many primitive satellites orbiting their homeworld. Their nation states are on the path towards joining together in a global government, and it is likely only a matter of time before they venture beyond their world and join the galactic community.

We should consider building an Observation Post above their world to study them more closely.

**Condition** (this text is used if):

- **Target "primitive civ":**
  - Country flag *"early_space_age"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Target "primitive civ":**
  - Country flag *"industrial_age"* is set OR Country flag *"machine_age"* is set OR Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set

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
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`) <- **this event**
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# action.12

- **Type:** Event
- **ID:** `action.12`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.12](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - **All of:**
    - Has an owner
    - **The owner:**
      - Country type is **Primitive** OR Country type is **Static Primitive**
  - **None of the following:**
    - Has Carrier Flag: Fotd Hunter
    - *@root = true*
    - `owner = true`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"ship_owner"*
  - **If the following is true:**
    - **Not:** Country flag *"encountered_first_primitive"* is set
  - **Then do:**
    - Set country flag *"encountered_first_primitive"*
- **FROM:**
  - **If the following is true:**
    - The owner exists
  - **Then do:**
    - **The owner:**
      - **Establish Contact:**
        - Who: Event Target:Ship Owner
      - Remember this as target *"primitive_civ"*
    - Remember this as target *"primitive_planet"*
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - **Not:** Country flag *"humans_late_medieval_age"* is set
    - **Not:** Country flag *"benefactor_empire"* is set
    - **None of the following:**
      - Country flag *"primitive_cousins_of\_"* is set
      - *@root = true*
      - `owner = true`
    - **Any one of:**
      - Country flag *"stone_age"* is set
      - Country flag *"bronze_age"* is set
      - Country flag *"iron_age"* is set
      - Country flag *"late_medieval_age"* is set
      - Country flag *"renaissance_age"* is set
      - Country flag *"steam_age"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [action.5](https://www.stnewhorizons.org/ai/events/action.5.md)
  - Stop processing
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - **None of these:**
      - Country flag *"humans_machine_age"* is set
      - Country flag *"humans_early_space_age"* is set
      - Country flag *"benefactor_empire"* is set
    - Country flag *"industrial_age"* is set OR Country flag *"machine_age"* is set OR Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [action.6](https://www.stnewhorizons.org/ai/events/action.6.md)
  - Stop processing
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - Country flag *"humans_late_medieval_age"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [galactic_features.101](https://www.stnewhorizons.org/ai/events/galactic_features.101.md)
  - Stop processing
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - Country flag *"humans_machine_age"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [galactic_features.102](https://www.stnewhorizons.org/ai/events/galactic_features.102.md)
  - Stop processing
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - Country flag *"humans_early_space_age"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [galactic_features.103](https://www.stnewhorizons.org/ai/events/galactic_features.103.md)
  - Stop processing
- **If the following is true:**
  - Target "primitive civ" exists
  - **Target "primitive civ":**
    - Country flag *"primitive_cousins_of\_"* is set
    - *@root = true*
    - `owner = true`
- **Then do:**
  - Stop processing

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

## Triggers (5)

Events this event fires:

- [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`) - from the event's own effects (not a specific option)
- [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`) - from the event's own effects (not a specific option)
- [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`) - from the event's own effects (not a specific option)
- [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`) - from the event's own effects (not a specific option)
- [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md) <- **this event**
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

## Flags set by this event

`encountered_first_primitive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Confidence Wavers

- **Type:** Event
- **ID:** `operation.5055`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5055](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5055)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Confidence Wavers (text key `operation.5055.name.regular`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target`
- **Picture:** `GFX_evt_spymaster` ([image](https://www.stnewhorizons.org/pictures/spymaster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A group of auxiliary operatives in the \[target_country.GetName\] has begun shying away from their assigned tasks, citing a lack of confidence in their overall purpose. Spymaster \[operation.leader.GetName\] would typically handle such matters without bringing them to our attention, but even without them knowing any details: these operatives seem unusually well-informed about Operation \[from.GetName\], and perhaps the spy network as a whole.

Given that these auxiliaries are kept isolated from our more active and better-informed agents, \[operation.leader.GetName\] suspects the operatives are being fed information from an outside source. \[operation.leader.GetHeSheCap\] also concede\[operation.leader.GetSXX\] that they may simply be highly perceptive individuals.

Given these doubts - and the threats posed to Operation \[from.GetName\] by each scenario - $role_spymaster$ \[operation.leader.GetName\] requests a directive on how to proceed.

**Condition** (this text is used if):

- Is not a Gestalt Consciousness

## Description variant 2 of 2

A group of auxiliary operatives in the \[target_country.GetName\] has begun lagging in their assigned tasks, displaying behavior which could be interpreted as doubt. We would typically handle such matters directly through Spymaster \[operation.leader.GetName\], but this group acts as though it can perceive the wider machinations of Operation \[from.GetName\], and perhaps the spy network as a whole.

Given that these auxiliaries are kept isolated from our more active agents, we suspect they are being fed information from an outside source. It is, however, also possible that their proximity to independent agents may simply have endowed these operatives with the kind of insight we may one day find useful.

Given these doubts - and the threats posed to Operation \[from.GetName\] by each scenario - $role_spymaster$ \[operation.leader.GetName\] requests a directive on how to proceed.

**Condition** (this text is used if):

- Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source -> Spynetwork:**
  - **None of these:**
    - Has active modifier **Lost Auxiliary Operatives**
    - Has active modifier **Insightful Auxiliary Operatives**
    - Has active modifier **Auxiliary Operatives Knew Too Much**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_op_confidence_wavers"* (1000 days)
- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - **Spynetwork:**
    - Remember this as target *"operation"*
  - **If the following is true:**
    - Is Targeted Espionage Operation: **yes**
  - **Then do:**
    - **Target -> The owner:**
      - Remember this as target *"target_country"*
  - **Otherwise:**
    - **Target:**
      - Remember this as target *"target_country"*

## Options (2)

1. The risks are too great; cut them loose.
2. Let us see where these 'insights' may lead.

## Option 1 of 2: The risks are too great; cut them loose.

Button text key: `operation.5055.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 600

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = -6`
  - `min = -300`
  - `max = -600`
- **The source -> Spynetwork:**
  - Apply modifier **"Lost Auxiliary Operatives"** for 360 days

## Option 2 of 2: Let us see where these 'insights' may lead.

Button text key: `operation.5055.b`

### Effects

- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 2`
      - **The source:**
        - Has Espionage Asset Matching Operation Theme: **yes**
    - Trigger event [operation.5056](https://www.stnewhorizons.org/ai/events/operation.5056.md) after 5 days
  - **1:**
    - **Modifier:**
      - `factor = 2`
      - **Has Opposing Ethics:**
        - COUNTRY1: Root
        - COUNTRY2: Event Target:Target Country
    - **Modifier:**
      - `factor = 5`
      - **Target "target country":**
        - Has Hostile Espionage Operation Ethics: **yes**
    - Trigger event [operation.5057](https://www.stnewhorizons.org/ai/events/operation.5057.md) after 5 days

### Triggers events

- [Unwavering Insight](https://www.stnewhorizons.org/ai/events/operation.5056.md) (`operation.5056`)
- [Panicked Operatives](https://www.stnewhorizons.org/ai/events/operation.5057.md) (`operation.5057`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Triggers (2)

Events this event fires:

- [Unwavering Insight](https://www.stnewhorizons.org/ai/events/operation.5056.md) (`operation.5056`) - from option 2
- [Panicked Operatives](https://www.stnewhorizons.org/ai/events/operation.5057.md) (`operation.5057`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`) <- **this event**
- depth 1: [Unwavering Insight](https://www.stnewhorizons.org/ai/events/operation.5056.md) (`operation.5056`)
- depth 1: [Panicked Operatives](https://www.stnewhorizons.org/ai/events/operation.5057.md) (`operation.5057`)

## Flags set by this event

`recent_op_confidence_wavers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

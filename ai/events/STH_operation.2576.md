# Operations Disrupted

- **Type:** Event
- **ID:** `STH_operation.2576`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2576](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2576)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operations Disrupted (text key `STH_operation.2576.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our operations against the \[From.GetName\] has become the victim of active counter-espionage activity. Our Spymaster was able to prevent most of our spy network from becoming compromised, but we have still suffered a significant setback. Some of our agents have been arrested or turned against us, and our remaining operatives have gone to ground.

**Condition** (this text is used if):

- **Not:** Country flag *"operation_compromised"* is set

## Description variant 2 of 2

Our operations against the \[From.GetName\] has become the victim of active counter-espionage activity. Our Spymaster attempted to prevent our spy network from becoming compromised but was unsuccessful. Our local operations have been exposed, and our remaining agents have been forced to flee back to the \[Root.GetName\].

**Condition** (this text is used if):

- Country flag *"operation_compromised"* is set

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text: Unfortunate. (key `UNFORTUNATE`)

This button text is used if:

- **Not:** Country flag *"operation_compromised"* is set

### Effects

- **If the following is true:**
  - Country flag *"asset_destroyed"* is set
- **Then do:**
  - *We have discovered that the \[target_country.GetName\] have hacked into our secure systems. We have changed our encryption accordingly.*
  - Remove country flag *"asset_destroyed"*
- **Otherwise:**
  - *Our agents have discovered an operation in progress.*

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Country flag *"operation_compromised"* is set
  - Target "target operation" exists
- **Then do:**
  - Destroy Espionage Operation: Event Target:Target Operation
- **If the following is true:**
  - Country flag *"sleeper_cell_compromised"* is set
- **Then do:**
  - **Tooltip info:**
    - **Pick a random spy network:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
        - **Target:**
          - Is the same as The source
      - Remove modifier **"Sleeper Cells"**
- Remove country flag *"operation_compromised"*
- Remove country flag *"sleeper_cell_compromised"*

## Triggered By (1)

Events that fire this event:

- [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`)
- depth 4: [Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2576.md) (`STH_operation.2576`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

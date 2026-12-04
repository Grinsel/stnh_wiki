# Data Assimilation

- **Type:** Event
- **ID:** `STH_borg.8`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.8](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Data Assimilation (text key `STH_borg.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgDataNode` ([image](https://www.stnewhorizons.org/pictures/borgDataNode.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Through the process of assimilation, the Collective accumulates vast quantities of data that must be collated and archived. Periodic review of information stored in auxiliary data nodes may yield new technological advances that can be assimilated into our own. If no distinctiveness can be found, the Unity of the Collective will be increased instead.

Displaying Data: Physics

Select Analysis Level

**Condition** (this text is used if):

- Country flag *"borg_research_conversion_physics"* is set

## Description variant 2 of 4

Through the process of assimilation, the Collective accumulates vast quantities of data that must be collated and archived. Periodic review of information stored in auxiliary data nodes may yield new technological advances that can be assimilated into our own. If no distinctiveness can be found, the Unity of the Collective will be increased instead.

Displaying Data: Society

Select Analysis Level

**Condition** (this text is used if):

- Country flag *"borg_research_conversion_society"* is set

## Description variant 3 of 4

Through the process of assimilation, the Collective accumulates vast quantities of data that must be collated and archived. Periodic review of information stored in auxiliary data nodes may yield new technological advances that can be assimilated into our own. If no distinctiveness can be found, the Unity of the Collective will be increased instead.

Displaying Data: Engineering

Select Analysis Level

**Condition** (this text is used if):

- Country flag *"borg_research_conversion_engineering"* is set

## Description variant 4 of 4

Through the process of assimilation, the Collective accumulates vast quantities of data that must be collated and archived. Periodic review of information stored in auxiliary data nodes may yield new technological advances that can be assimilated into our own. If no distinctiveness can be found, the Unity of the Collective will be increased instead.

Select Data Archive

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire

## Options (4)

1. Access Physics Nodes.
2. Access Society Nodes.
3. Access Engineering Nodes.
4. Done

## Option 1 of 4: Access Physics Nodes.

This button text is used if:

- **Not:** Country flag *"borg_assimilated_physics_research"* is set

Button text: Access Physics Nodes. (key `STH_borg.8.physics`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"borg_assimilated_physics_research"* is set

### Effects

- Set country flag *"borg_research_conversion_physics"*
- Trigger event [STH_borg.9](https://www.stnewhorizons.org/ai/events/STH_borg.9.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`)

### Flags set

`borg_research_conversion_physics`

## Option 2 of 4: Access Society Nodes.

This button text is used if:

- **Not:** Country flag *"borg_assimilated_society_research"* is set

Button text: Access Society Nodes. (key `STH_borg.8.society`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"borg_assimilated_society_research"* is set

### Effects

- Set country flag *"borg_research_conversion_society"*
- Trigger event [STH_borg.9](https://www.stnewhorizons.org/ai/events/STH_borg.9.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`)

### Flags set

`borg_research_conversion_society`

## Option 3 of 4: Access Engineering Nodes.

This button text is used if:

- **Not:** Country flag *"borg_assimilated_engineering_research"* is set

Button text: Access Engineering Nodes. (key `STH_borg.8.engineering`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"borg_assimilated_engineering_research"* is set

### Effects

- Set country flag *"borg_research_conversion_engineering"*
- Trigger event [STH_borg.9](https://www.stnewhorizons.org/ai/events/STH_borg.9.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`)

### Flags set

`borg_research_conversion_engineering`

## Option 4 of 4: Done

Button text key: `DONE`

### Effects

- Remove country flag *"borg_assimilated_physics_research"*
- Remove country flag *"borg_assimilated_society_research"*
- Remove country flag *"borg_assimilated_engineering_research"*

## Triggered By (2)

Events that fire this event:

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`) - via option 1 "Tier 1.", option 2 "Tier 2.", option 3 "Tier 3.", option 4 "Tier 4.", option 5 "Tier 5.", option 6 "Tier 6.", option 7 "Tier 7.", option 8 "Tier 8.", option 9 "Tier 9.", option 10 "Tier 10.", option 11 "Tier 11.", option 12 "Return to Access Menu."
- [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md)
- depth 1: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`) <- **this event**
- depth 2: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`)

## Flags set by this event

`borg_research_conversion_engineering`, `borg_research_conversion_physics`, `borg_research_conversion_society`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

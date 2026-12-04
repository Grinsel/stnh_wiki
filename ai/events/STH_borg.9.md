# Data Assimilation

- **Type:** Event
- **ID:** `STH_borg.9`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Data Assimilation (text key `STH_borg.8.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Based on event:** [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`) (inherits its definition)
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

## Options (12)

1. Tier 1.
2. Tier 2.
3. Tier 3.
4. Tier 4.
5. Tier 5.
6. Tier 6.
7. Tier 7.
8. Tier 8.
9. Tier 9.
10. Tier 10.
11. Tier 11.
12. Return to Access Menu.

## Option 1 of 12: Tier 1.

Button text key: `STH_borg.9.tier1`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 1`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 1`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 1`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 1`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 1`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 2 of 12: Tier 2.

Button text key: `STH_borg.9.tier2`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 2`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 2`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 2`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 2`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 2`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 3 of 12: Tier 3.

Button text key: `STH_borg.9.tier3`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 3`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 3`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 3`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 3`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 3`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 4 of 12: Tier 4.

Button text key: `STH_borg.9.tier4`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 4`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 4`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 4`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 4`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 4`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 5 of 12: Tier 5.

Button text key: `STH_borg.9.tier5`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 5`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 5`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 5`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 5`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 5`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 6 of 12: Tier 6.

Button text key: `STH_borg.9.tier6`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 6`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 6`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 6`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 6`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 6`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 7 of 12: Tier 7.

Button text key: `STH_borg.9.tier7`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 7`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 7`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 7`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 7`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 7`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 8 of 12: Tier 8.

Button text key: `STH_borg.9.tier8`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 8`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 8`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 8`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 8`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 8`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 9 of 12: Tier 9.

Button text key: `STH_borg.9.tier9`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 9`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 9`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 9`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 9`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 9`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 10 of 12: Tier 10.

Button text key: `STH_borg.9.tier10`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 10`

### Shows if

The option is only shown if:

- **Borg Can Convert Research:**
  - `tier = 10`

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 10`
  - **Borg Research Conversion Society:**
    - **Convert Borg Research:**
      - Type: Society
      - `tier = 10`
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 10`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 11 of 12: Tier 11.

Button text key: `STH_borg.9.tier11`

### Requires

The option can only be picked if:

- **Borg Afford Convert Research:**
  - `tier = 11`

### Shows if

The option is only shown if:

- *Never*

### Effects

- **Depending on:**
  - Trigger: Has Country Flag
  - **Borg Research Conversion Physics:**
    - **Convert Borg Research:**
      - Type: Physics
      - `tier = 11`
  - **Borg Research Conversion Society:**
    - Convert Borg Research Society Tier11: **yes**
  - **Borg Research Conversion Engineering:**
    - **Convert Borg Research:**
      - Type: Engineering
      - `tier = 11`
- ***Behind the scenes:***
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Option 12 of 12: Return to Access Menu.

Button text key: `STH_borg.9.back`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"borg_research_conversion_physics"*
  - Remove country flag *"borg_research_conversion_society"*
  - Remove country flag *"borg_research_conversion_engineering"*
  - Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

### Triggers events

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)

## Triggered By (1)

Events that fire this event:

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`) - via option 1 "Access Physics Nodes.", option 2 "Access Society Nodes.", option 3 "Access Engineering Nodes."

## Triggers (1)

Events this event fires:

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md)
- depth 1: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)
- depth 2: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

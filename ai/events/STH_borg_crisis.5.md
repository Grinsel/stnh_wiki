# Transwarp Corridor

- **Type:** Event
- **ID:** `STH_borg_crisis.5`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.5](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Transwarp Corridor (text key `STH_borg_crisis.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_transwarpCorridor` ([image](https://www.stnewhorizons.org/pictures/transwarpCorridor.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The efforts to open a portal into the transwarp network have been successful, allowing access to distances further than the \[Root.GetName\] have travelled before.

Initial sensor telemetry suggests evidence of intelligent life, however this is not certain. Several options are available.

**Condition** (this text is used if):

- **Not:** Country flag *"delayed_borg_investigation"* is set

## Description variant 2 of 3

Despite delays in undertaking the transwarp project, the efforts to open a portal into the transwarp network have been successful, allowing access to distances further than the \[Root.GetName\] have travelled before.

Initial sensor telemetry suggests evidence of intelligent life, however this is not certain. Several options are available.

**Condition** (this text is used if):

- Country flag *"delayed_borg_investigation"* is set

## Description variant 3 of 3

Following previous forays into the transwarp network, the \[Root.GetName\] has amassed a wealth of knowledge about the domain.

Continued exploration could return valuable data.

**Condition** (this text is used if):

- Country flag *"exploredTranswarpCorridor"* is set

## Options (4)

1. Send a small exploratory fleet.
2. Send a large exploratory fleet.
3. Review in 2 years.
4. Terminate the research.

## Option 1 of 4: Send a small exploratory fleet.

Button text key: `STH_borg_crisis.5.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000

### Effects

- **The owner:**
  - Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"exploredTranswarpCorridor"*
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_borg_crisis.8](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) after 7 days
      - Trigger event [STH_borg_crisis.5](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) after 720 days (random delay up to 90 days)
    - **40:**
      - Trigger event [STH_borg_crisis.7](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) after 7 days
      - **For every country:**
        - **Where:**
          - Is a normal country
          - Has communications with The root scope
          - **Not:** Is Country: Root
        - Trigger event [STH_borg_crisis.6](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) after 28 days (random delay up to 7 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

### Flags set

`exploredTranswarpCorridor`

## Option 2 of 4: Send a large exploratory fleet.

Button text key: `STH_borg_crisis.5.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 5000

### Effects

- Colossal Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"exploredTranswarpCorridor"*
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_borg_crisis.8](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) after 7 days
      - Trigger event [STH_borg_crisis.5](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) after 720 days (random delay up to 90 days)
    - **20:**
      - Trigger event [STH_borg_crisis.7](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) after 7 days
      - **For every country:**
        - **Where:**
          - Is a normal country
          - Has communications with The root scope
          - **Not:** Is Country: Root
        - Trigger event [STH_borg_crisis.6](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

### Flags set

`exploredTranswarpCorridor`

## Option 3 of 4: Review in 2 years.

Button text key: `STH_borg_crisis.5.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"delayed_borg_investigation"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"delayed_borg_investigation"*
  - Trigger event [STH_borg_crisis.5](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) after 720 days (random delay up to 90 days)

### Triggers events

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)

### Flags set

`delayed_borg_investigation`

## Option 4 of 4: Terminate the research.

Button text key: `STH_borg_crisis.5.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_crisis.7](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) after 1 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)

## Triggered By (2)

Events that fire this event:

- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) - via option 1 "Proceed."
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - via option 1 "Send a small exploratory fleet.", option 2 "Send a large exploratory fleet.", option 3 "Review in 2 years."

## Triggers (4)

Events this event fires:

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - from option 1, option 2, option 3
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`) - from option 1, option 2
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`) - from option 1, option 2, option 4
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`) - from option 1, option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) <- **this event**
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

## Flags set by this event

`delayed_borg_investigation`, `exploredTranswarpCorridor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

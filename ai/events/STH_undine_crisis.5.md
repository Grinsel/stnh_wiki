# Fluidic Space

- **Type:** Event
- **ID:** `STH_undine_crisis.5`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.5](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Fluidic Space (text key `STH_undine_crisis.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineBorg1` ([image](https://www.stnewhorizons.org/pictures/undineBorg1.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Efforts to open a portal into Fluidic Space have been successful. The Collective now has the means to enter the domain at will.

Initial sensor telemetry suggests evidence of intelligent life, however this is not certain. Several options are available.

**Condition** (this text is used if):

- **Not:** Country flag *"exploredFluidicSpace"* is set

## Description variant 2 of 2

Following previous forays into Fluidic Space, the Collective has amassed a wealth of knowledge about the domain, as well as recovered valuable biological samples for assimilation.

Continued exploration could return even more data.

A new special project has been added to your mission log.

**Condition** (this text is used if):

- Country flag *"exploredFluidicSpace"* is set

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - **Give Technology:**
    - Tech: Parallel-Dimensional Travel
    - Message: **no**
- **If the following is true:**
  - **Not:** Country flag *"fluidicSpaceExplorationDelayed"* is set
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"firstFluidicSpaceDiscovery"* is set
    - Country flag *"exploredFluidicSpace"* is set
  - **Then do:**
    - Set country flag *"firstFluidicSpaceDiscovery"*
    - **Enable special project:**
      - Name: Assimilate Fluidic Space Microbes
      - Owner: Root
      - Location: Capital Scope
  - **Otherwise, if:**
    - **Not:** Country flag *"secondFluidicSpaceDiscovery"* is set
    - Country flag *"exploredFluidicSpace"* is set
  - **Then do:**
    - Set country flag *"secondFluidicSpaceDiscovery"*
    - **Enable special project:**
      - Name: Assimilate Fluidic Space Reef Organism
      - Owner: Root
      - Location: Capital Scope
  - **Otherwise, if:**
    - **Not:** Has Special Project: Assimilate Additional Fluidic Space Samples
    - Country flag *"exploredFluidicSpace"* is set
  - **Then do:**
    - **Enable special project:**
      - Name: Assimilate Additional Fluidic Space Samples
      - Owner: Root
      - Location: Capital Scope
- **Otherwise:**
  - Remove country flag *"fluidicSpaceExplorationDelayed"*

## Options (4)

1. Send a small probe fleet.
2. Send a large probe fleet.
3. Review in 720 cycles.
4. Terminate the research.

## Option 1 of 4: Send a small probe fleet.

Button text key: `STH_undine_crisis.5.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000

### Effects

- Huge Fixed Energy Cost: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 1`
  - `max = 1500`
  - `min = 1500`
- ***Behind the scenes:***
  - Set country flag *"exploredFluidicSpace"*
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_undine_crisis.5](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) after 720 days (random delay up to 90 days)
    - **20:**
      - Create Undine Crisis: **yes**
      - Trigger event [STH_undine_crisis.7](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) after 1 days
      - **For every country:**
        - **Where:**
          - Has communications with The root scope
          - **Not:** Is Country: Root
        - Trigger event [STH_undine_crisis.6](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) after 28 days (random delay up to 7 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`)
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`)

### Flags set

`exploredFluidicSpace`

## Option 2 of 4: Send a large probe fleet.

Button text key: `STH_undine_crisis.5.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 5000

### Effects

- Colossal Fixed Energy Cost: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 1`
  - `max = 7500`
  - `min = 7500`
- ***Behind the scenes:***
  - Set country flag *"exploredFluidicSpace"*
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_undine_crisis.5](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) after 720 days (random delay up to 90 days)
    - **40:**
      - Create Undine Crisis: **yes**
      - Trigger event [STH_undine_crisis.7](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) after 1 days
      - **For every country:**
        - **Where:**
          - Has communications with The root scope
          - **Not:** Is Country: Root
        - Trigger event [STH_undine_crisis.6](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`)
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`)

### Flags set

`exploredFluidicSpace`

## Option 3 of 4: Review in 720 cycles.

Button text key: `STH_undine_crisis.5.c`

### Effects

- ***Behind the scenes:***
  - Set country flag *"fluidicSpaceExplorationDelayed"*
  - Trigger event [STH_undine_crisis.5](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) after 720 days (random delay up to 90 days)

### Triggers events

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)

### Flags set

`fluidicSpaceExplorationDelayed`

## Option 4 of 4: Terminate the research.

Button text key: `STH_undine_crisis.5.d`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (2)

Events that fire this event:

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`) - via option 1 "Proceed."
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`) - via option 1 "Send a small probe fleet.", option 2 "Send a large probe fleet.", option 3 "Review in 720 cycles."

## Triggers (3)

Events this event fires:

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`) - from option 1, option 2, option 3
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`) - from option 1, option 2
- [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`) - from option 1, option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) (`STH_undine_crisis.2`)
- depth 1: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) (`STH_undine_crisis.4`)
- depth 2: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`) <- **this event**
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`)
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`)

## Flags set by this event

`exploredFluidicSpace`, `firstFluidicSpaceDiscovery`, `fluidicSpaceExplorationDelayed`, `secondFluidicSpaceDiscovery`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

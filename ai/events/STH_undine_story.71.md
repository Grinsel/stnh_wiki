# Open Rifts to invade

- **Type:** Event
- **ID:** `STH_undine_story.71`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.71](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Open Rifts to invade (text key `STH_undine_story.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undine_bio` ([image](https://www.stnewhorizons.org/pictures/undine_bio.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

With our targets decided, the Delta Quadrant is ripe for our invasion. Using the knowledge that we have learnt we can now open a single rift to each of our targets. Doing so will signal that our invasion is ready to begin.

Open a new rift via a special project to begin our staging ground for invasion.

**Condition** (this text is used if):

- Country flag *"undine_invasion_war_delta"* is set

## Description variant 2 of 4

With our targets decided, the Alpha and Beta Quadrants is ready for our invasion. Using the knowledge that we have learnt we can now open a single rift to each of our targets. Doing so will signal that our invasion is ready to begin.

Open a new rift via a special project to begin our staging ground for invasion.

**Condition** (this text is used if):

- Country flag *"undine_invasion_war_alphabeta"* is set

## Description variant 3 of 4

With our targets decided, the Gamma Quadrant is ready to be purged by our forces. Using the knowledge that we have learnt we can now open a single rift to each of our targets. Doing so will signal that our invasion is ready to begin.

Open a new rift via a special project to begin our staging ground for invasion.

**Condition** (this text is used if):

- Country flag *"undine_invasion_war_gamma"* is set

## Description variant 4 of 4

The whole of the Milky Way will know our fury. Using the knowledge that we have learnt we can now open a single rift to each of our targets. Doing so will signal that our invasion is ready to begin.

Open a new rift via a special project to begin our staging ground for invasion.

**Condition** (this text is used if):

- Country flag *"undine_invasion_war_all"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space"* is set
    - **None of these:**
      - Star flag *"fluidic_space_home"* is set
      - Star flag *"fluidic_rift_system_1"* is set
  - Remember this globally as target *"rift_system_1"*
  - **The star system:**
    - Remember this globally as target *"rift_system_1"*
    - Set star flag *"rift_system_1"*
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this globally as target *"rift_system_1_loc"*

## Options (4)

1. Open rifts to the Delta Quadrant.
2. Open rifts to the Alpha-Beta Quadrant.
3. Open rifts to the Gamma Quadrant.
4. Open all rifts.

## Option 1 of 4: Open rifts to the Delta Quadrant.

Button text key: `STH_undine_story.71.a`

### Requires

The option can only be picked if:

- Country flag *"undine_invasion_war_delta"* is set

### Effects

- **Enable special project:**
  - Name: Open up a Fluidic Rift
  - Location: Event Target:Rift System 1 Loc

## Option 2 of 4: Open rifts to the Alpha-Beta Quadrant.

Button text key: `STH_undine_story.71.b`

### Requires

The option can only be picked if:

- Country flag *"undine_invasion_war_alphabeta"* is set

### Effects

- **Enable special project:**
  - Name: Open up a Fluidic Rift
  - Location: Event Target:Rift System 1 Loc

## Option 3 of 4: Open rifts to the Gamma Quadrant.

Button text key: `STH_undine_story.71.c`

### Requires

The option can only be picked if:

- Country flag *"undine_invasion_war_gamma"* is set

### Effects

- **Enable special project:**
  - Name: Open up a Fluidic Rift
  - Location: Event Target:Rift System 1 Loc

## Option 4 of 4: Open all rifts.

Button text key: `STH_undine_story.71.d`

### Requires

The option can only be picked if:

- Country flag *"undine_invasion_war_all"* is set

### Effects

- **Enable special project:**
  - Name: Open up a Fluidic Rift
  - Location: Event Target:Rift System 1 Loc

## Triggered By (1)

Events that fire this event:

- [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`) - via option 1 "Delta Quadrant.", option 2 "Alpha-Beta Quadrants.", option 3 "Gamma Quadrant.", option 4 "All out War."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`)
- depth 5: [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`) <- **this event**

## Flags set by this event

`rift_system_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

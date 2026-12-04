# Nodal Consciousness Discovered

- **Type:** Event
- **ID:** `preftl.2101`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2101](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Nodal Consciousness Discovered (text key `preftl.2101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.owner.capital_scope`
- **Picture:** `GFX_evt_ongoing_disaster` ([image](https://www.stnewhorizons.org/pictures/ongoing_disaster.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[from.owner.GetSpeciesAdj\] explorers on \[from.owner.capital_scope.GetName\] have discovered a previously unknown species of molluscoid. On its own, each of these creatures barely qualifies as sapient. However, when two or more are joined through physical contact, they form a semi-conscious node. Theoretically, these nodes should be capable of an exponential growth in cognitive power.

Simply put, the people of \[from.owner.capital_scope.GetName\] have stumbled onto a biological thinking machine. Given time, this discovery could herald the advent of an Organic Singularity.

Our policy is to never interfere with \[owner.GetPreFTLLower\] worlds, but can we really afford to stand by and watch?

**Condition** (this text is used if):

- Has policy: *"interference_not_allowed"*

## Description variant 2 of 2

\[from.owner.GetSpeciesAdj\] explorers on \[from.owner.capital_scope.GetName\] have discovered a previously unknown species of molluscoid. On its own, each of these creatures barely qualifies as sapient. However, when two or more are joined through physical contact, they form a semi-conscious node. Theoretically, these nodes should be capable of an exponential growth in cognitive power.

Simply put, the people of \[from.owner.capital_scope.GetName\] have stumbled onto a biological thinking machine. Given time, this discovery could herald the advent of an Organic Singularity.

**Condition** (this text is used if):

- **Not:** Has policy: *"interference_not_allowed"*

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"preftl_2100_fired"* is set
  - Country flag *"had_observation_situation"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"preftl_2100_fired"*
- Set country flag *"had_observation_situation"*
- **Start Situation:**
  - Type: Organic Singularity
  - **Target:** from.owner.capital_scope
  - **Effect:**
    - Remember this as target *"singularity_situation"*

## Options (3)

1. Watch and Learn
2. Prevent the Singularity
3. Promote the Singularity

## Option 1 of 3: Watch and Learn

Button text key: `preftl.2101.a`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Research
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **Target "singularity situation":**
  - Set Situation Approach: Watch and Learn

## Option 2 of 3: Prevent the Singularity

Button text key: `preftl.2101.b`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Genetics
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **If the following is true:**
  - Has policy: *"interference_not_allowed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Interference
    - Option: Active Interference
    - Cooldown: **yes**
- **Target "singularity situation":**
  - Set Situation Approach: Prevent Singularity

## Option 3 of 3: Promote the Singularity

Button text key: `preftl.2101.c`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Genetics
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **If the following is true:**
  - Has policy: *"interference_not_allowed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Interference
    - Option: Active Interference
    - Cooldown: **yes**
- **Target "singularity situation":**
  - Set Situation Approach: Promote Singularity

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "singularity situation":**
    - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`preftl.2100`](https://www.stnewhorizons.org/ai/events/preftl.2100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`preftl.2100`](https://www.stnewhorizons.org/ai/events/preftl.2100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2100`](https://www.stnewhorizons.org/ai/events/preftl.2100.md)
- depth 1: [Nodal Consciousness Discovered](https://www.stnewhorizons.org/ai/events/preftl.2101.md) (`preftl.2101`) <- **this event**

## Flags set by this event

`had_observation_situation`, `preftl_2100_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

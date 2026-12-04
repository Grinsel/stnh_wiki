# Outbreak

- **Type:** Event
- **ID:** `preftl.2001`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2001](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Outbreak (text key `preftl.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.owner.capital_scope`
- **Picture:** `GFX_evt_disease_outbreak` ([image](https://www.stnewhorizons.org/pictures/disease_outbreak.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

A novel zoonotic disease has appeared on \[from.owner.capital_scope.GetName\]. Without the medical technology required to combat the infection, the population is quickly succumbing to misery and death.

Our policy is to never interfere with \[owner.GetPreFTLLower\] worlds, but can we really stand idly by while these people suffer?

**Condition** (this text is used if):

- **Not:** Country flag *"outbreak_perpetrator"* is set
- Has policy: *"interference_not_allowed"*

## Description variant 2 of 3

A novel zoonotic disease has appeared on \[from.owner.capital_scope.GetName\]. Without the medical technology required to combat the infection, the population is quickly succumbing to misery and death.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"outbreak_perpetrator"* is set
  - Has policy: *"interference_not_allowed"*

## Description variant 3 of 3

The disease we introduced to an unsuspecting population has spread beyond our control. Without the medical technology required to combat the infection, the planet's people are quickly succumbing to misery and death.

**Condition** (this text is used if):

- Country flag *"outbreak_perpetrator"* is set

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"preftl_2000_fired"* is set
  - Country flag *"had_observation_situation"* is set
  - **The source -> The owner:**
    - Current Awareness Level: Full

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"preftl_2000_fired"*
- Set country flag *"had_observation_situation"* (7200 days)
- **If the following is true:**
  - Country flag *"outbreak_perpetrator"* is set
- **Then do:**
  - **Start Situation:**
    - Type: Zoonotic Plague
    - **Target:** event_target:accidental_outbreak_planet
    - **Effect:**
      - Remember this as target *"plague_situation"*
- **Otherwise:**
  - **Start Situation:**
    - Type: Zoonotic Plague
    - **Target:** from.owner.capital_scope
    - **Effect:**
      - Remember this as target *"plague_situation"*

## Options (3)

1. Watch and Learn
2. Provide Aid
3. Promote the Disease

## Option 1 of 3: Watch and Learn

Button text key: `preftl.2001.a`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Research
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **Target "plague situation":**
  - Set Situation Approach: Watch and Learn

## Option 2 of 3: Provide Aid

Button text key: `preftl.2001.b`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Balance Sheet
  - Icon Background: GFX Situation Approach Bg Green
  - This option will change your Approach to this Situation.
- **Target "plague situation":**
  - Set Situation Approach: Provide Aid

## Option 3 of 3: Promote the Disease

Button text key: `preftl.2001.c`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach This Is Fine
  - Icon Background: GFX Situation Approach Bg Red
  - This option will change your Approach to this Situation.
- **Target "plague situation":**
  - Set Situation Approach: Promote the Disease

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "plague situation":**
    - Set Situation Locked: **no**

## Triggered By (2)

Events that fire this event:

- [`preftl.2000`](https://www.stnewhorizons.org/ai/events/preftl.2000.md) - via its own effects (not a specific option)
- [Accidental Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2155.md) (`preftl.2155`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.2000`](https://www.stnewhorizons.org/ai/events/preftl.2000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2000`](https://www.stnewhorizons.org/ai/events/preftl.2000.md)
- depth 1: [Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2001.md) (`preftl.2001`) <- **this event**
- depth 2: [Accidental Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2155.md) (`preftl.2155`)

## Flags set by this event

`had_observation_situation`, `preftl_2000_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

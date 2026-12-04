# New World Order

- **Type:** Event
- **ID:** `preftl.2167`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2167](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2167)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** New World Order (text key `preftl.2167.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.owner.capital_scope`
- **Picture:** `GFX_evt_open_revolt` ([image](https://www.stnewhorizons.org/pictures/open_revolt.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Preaching a radical doctrine of planetary unification, a charismatic leader has appeared on \[from.owner.capital_scope.GetName\]. Now, only a small and relatively ill-equipped band of rebels stands opposed to majoritarian rule.

Our policy is to never interfere with \[owner.GetPreFTLLower\] worlds, but can we really afford to stand by and watch?

**Condition** (this text is used if):

- Has policy: *"interference_not_allowed"*

## Description variant 2 of 2

Preaching a radical doctrine of planetary unification, a charismatic leader has appeared on \[from.owner.capital_scope.GetName\]. Now, only a small and relatively ill-equipped band of rebels stands opposed to majoritarian rule.

**Condition** (this text is used if):

- **Not:** Has policy: *"interference_not_allowed"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"preftl.2166_fired"*
- Set country flag *"had_observation_situation"* (5400 days)
- Set global flag *"ongoing_nwo_situation"*
- **The owner:**
  - **Start Situation:**
    - Type: New World Order
    - **Target:** from.owner.capital_scope
    - **Effect:**
      - Remember this as target *"nwo_situation"*
- **The source -> The owner:**
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: From.Owner.Species
    - Name:
    - +4 Skill
    - **Traits:**
      - Trait: Iron Fist
  - **The newly created leader:**
    - +1 Set Age
  - Set Leader: Last Created Leader

## Options (3)

1. Watch and Learn
2. Aid Leader
3. Aid Rebels

## Option 1 of 3: Watch and Learn

Button text key: `preftl.2167.a`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Research
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **Target "nwo situation":**
  - Set Situation Approach: Watch and Learn

## Option 2 of 3: Aid Leader

Button text key: `preftl.2167.b`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Influence
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **If the following is true:**
  - Has policy: *"interference_not_allowed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Interference
    - Option: Active Interference
    - Cooldown: **yes**
- **Target "nwo situation":**
  - Set Situation Approach: Aid Leader

## Option 3 of 3: Aid Rebels

Button text key: `preftl.2167.c`

### Effects

- **Icon:**
  - Icon: GFX Situation Approach Suspicious
  - Icon Background: GFX Situation Approach Bg Yellow
  - This option will change your Approach to this Situation.
- **If the following is true:**
  - Has policy: *"interference_not_allowed"*
- **Then do:**
  - **Set Policy:**
    - Policy: Interference
    - Option: Active Interference
    - Cooldown: **yes**
- **Target "nwo situation":**
  - Set Situation Approach: Aid Rebels

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "nwo situation":**
    - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`preftl.2166`](https://www.stnewhorizons.org/ai/events/preftl.2166.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`preftl.2166`](https://www.stnewhorizons.org/ai/events/preftl.2166.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2166`](https://www.stnewhorizons.org/ai/events/preftl.2166.md)
- depth 1: [New World Order](https://www.stnewhorizons.org/ai/events/preftl.2167.md) (`preftl.2167`) <- **this event**

## Flags set by this event

`had_observation_situation`, `ongoing_nwo_situation`, `preftl.2166_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

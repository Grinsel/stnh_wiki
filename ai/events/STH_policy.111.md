# A Quiet Political Offer

- **Type:** Event
- **ID:** `STH_policy.111`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.111](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** A Quiet Political Offer (text key `STH_policy.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[From.GetName\] has approached us in confidence. They argue that our future would be more secure and more prosperous within their Coalition than in the one we serve now. If we agree, we would leave our current partners and join theirs.

**Condition** (this text is used if):

- **The source:**
  - Has Federation: **yes**

## Description variant 2 of 2

\[From.GetName\] has approached us in confidence. They argue that our future would be better served by abandoning our current Coalition and aligning directly with them to form the nucleus of a new interstellar bloc.

**Condition** (this text is used if):

- **The source:**
  - **Not:** Has Federation:

## Options (3)

1. Leave and Join Their Coalition.
2. Leave and Align With Them.
3. Remain With Our Current Partners.

## Option 1 of 3: Leave and Join Their Coalition.

Button text key: `STH_policy.111.a`

### Shows if

The option is only shown if:

- **The source:**
  - Has Federation: **yes**
  - Is federation leader
  - Is at peace
- Is not federation leader
- Is at peace

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "coalitionOutreachDefendingLeader" exists
    - **Target "coalitionOutreachDefendingLeader":**
      - Is player-controlled
      - **Not:** Is the same as The root scope
  - **Then do:**
    - **Target "coalitionOutreachDefendingLeader":**
      - Trigger event [STH_policy.119](https://www.stnewhorizons.org/ai/events/STH_policy.119.md) after 5 days
  - Remove country flag *"coalition_outreach_counter_aid"*
  - Remove country flag *"coalition_outreach_counter_reforms"*
  - **The federation:**
    - -25 Add Cohesion
    - **Every Member:**
      - **Where:**
        - **Not:** Is the same as The root scope
      - Apply opinion modifier *"opinion_changed_federation"* towards The root scope
      - Apply opinion modifier *"opinion_outraged"* towards The source
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: From
    - Override Requirements: **yes**
  - Apply opinion modifier *"opinion_large_boost"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = 25`
  - **The source:**
    - Apply opinion modifier *"opinion_large_boost"* towards The root scope
    - **Add Trust:**
      - Who: Root
      - `amount = 25`
    - Trigger event [STH_policy.112](https://www.stnewhorizons.org/ai/events/STH_policy.112.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+35 priority**
- **+20 priority**
- **+30 priority**
- **+20 priority**
- **+30 priority**
- **+15 priority**
- **+40 priority**
- **+20 priority**
- **+15 priority**
- **-20 priority**
- **-15 priority**
- **-35 priority**
- **-20 priority**
- **-20 priority**
- **-40 priority**
- **-40 priority**
- **-70 priority**

### Triggers events

- [Coalition Defection Secured](https://www.stnewhorizons.org/ai/events/STH_policy.112.md) (`STH_policy.112`)
- [A Coalition Member Defects](https://www.stnewhorizons.org/ai/events/STH_policy.119.md) (`STH_policy.119`)

## Option 2 of 3: Leave and Align With Them.

Button text key: `STH_policy.111.b`

### Shows if

The option is only shown if:

- **The source:**
  - **Not:** Has Federation:
  - Is at peace
- Is not federation leader
- Is at peace

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "coalitionOutreachDefendingLeader" exists
    - **Target "coalitionOutreachDefendingLeader":**
      - Is player-controlled
      - **Not:** Is the same as The root scope
  - **Then do:**
    - **Target "coalitionOutreachDefendingLeader":**
      - Trigger event [STH_policy.119](https://www.stnewhorizons.org/ai/events/STH_policy.119.md) after 5 days
  - Remove country flag *"coalition_outreach_counter_aid"*
  - Remove country flag *"coalition_outreach_counter_reforms"*
  - **The federation:**
    - -25 Add Cohesion
    - **Every Member:**
      - **Where:**
        - **Not:** Is the same as The root scope
      - Apply opinion modifier *"opinion_changed_federation"* towards The root scope
      - Apply opinion modifier *"opinion_outraged"* towards The source
  - **Leave Alliance:**
    - Override Requirements: **yes**
    - Apply Opinion Penalty: **no**
  - **Join Alliance:**
    - Who: From
    - Override Requirements: **yes**
  - Apply opinion modifier *"opinion_large_boost"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = 25`
  - **The source:**
    - Apply opinion modifier *"opinion_large_boost"* towards The root scope
    - **Add Trust:**
      - Who: Root
      - `amount = 25`
    - Trigger event [STH_policy.113](https://www.stnewhorizons.org/ai/events/STH_policy.113.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 8`
- **+35 priority**
- **+20 priority**
- **+30 priority**
- **+20 priority**
- **+25 priority**
- **+10 priority**
- **+40 priority**
- **+20 priority**
- **-20 priority**
- **-15 priority**
- **-35 priority**
- **-20 priority**
- **-20 priority**
- **-40 priority**
- **-40 priority**
- **-70 priority**

### Triggers events

- [A New Bloc Begins](https://www.stnewhorizons.org/ai/events/STH_policy.113.md) (`STH_policy.113`)
- [A Coalition Member Defects](https://www.stnewhorizons.org/ai/events/STH_policy.119.md) (`STH_policy.119`)

## Option 3 of 3: Remain With Our Current Partners.

Button text key: `STH_policy.111.c`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "coalitionOutreachDefendingLeader" exists
    - **Target "coalitionOutreachDefendingLeader":**
      - Is player-controlled
      - **Not:** Is the same as The root scope
  - **Then do:**
    - **Target "coalitionOutreachDefendingLeader":**
      - Trigger event [STH_policy.118](https://www.stnewhorizons.org/ai/events/STH_policy.118.md) after 5 days
  - Remove country flag *"coalition_outreach_counter_aid"*
  - Remove country flag *"coalition_outreach_counter_reforms"*
  - Apply opinion modifier *"opinion_failed_conference"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = -25`
  - **The source:**
    - Apply opinion modifier *"opinion_failed_conference"* towards The root scope
    - **Add Trust:**
      - Who: Root
      - `amount = -25`
    - Trigger event [STH_policy.114](https://www.stnewhorizons.org/ai/events/STH_policy.114.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+40 priority**
- **+30 priority**
- **+40 priority**
- **+25 priority**
- **+20 priority**
- **+20 priority**
- **+20 priority**
- **-20 priority**
- **-20 priority**
- **-30 priority**
- **-20 priority**
- **-20 priority**
- **+40 priority**
- **+70 priority**

### Triggers events

- [Coalition Approach Rejected](https://www.stnewhorizons.org/ai/events/STH_policy.114.md) (`STH_policy.114`)
- [Our Member Remains](https://www.stnewhorizons.org/ai/events/STH_policy.118.md) (`STH_policy.118`)

## Triggered By (1)

Events that fire this event:

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [Coalition Defection Secured](https://www.stnewhorizons.org/ai/events/STH_policy.112.md) (`STH_policy.112`) - from option 1
- [A New Bloc Begins](https://www.stnewhorizons.org/ai/events/STH_policy.113.md) (`STH_policy.113`) - from option 2
- [Coalition Approach Rejected](https://www.stnewhorizons.org/ai/events/STH_policy.114.md) (`STH_policy.114`) - from option 3
- [Our Member Remains](https://www.stnewhorizons.org/ai/events/STH_policy.118.md) (`STH_policy.118`) - from option 3
- [A Coalition Member Defects](https://www.stnewhorizons.org/ai/events/STH_policy.119.md) (`STH_policy.119`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)
- depth 10: [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)
- depth 11: [A Quiet Political Offer](https://www.stnewhorizons.org/ai/events/STH_policy.111.md) (`STH_policy.111`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

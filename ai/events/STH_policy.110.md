# Coalition Realignment

- **Type:** Event
- **ID:** `STH_policy.110`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.110](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Coalition Realignment (text key `STH_policy.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Several known states are presently tied to foreign Coalitions. Select which one we should quietly approach with an offer to defect into our own bloc.

**Condition** (this text is used if):

- Has Federation: **yes**
- Target "coalitionOutreachCandidate1" exists OR Target "coalitionOutreachCandidate2" exists OR Target "coalitionOutreachCandidate3" exists OR Target "coalitionOutreachCandidate4" exists OR Target "coalitionOutreachCandidate5" exists

## Description variant 2 of 3

Several known states are presently tied to foreign Coalitions. Select which one we should quietly approach with an offer to break away and align with us as the foundation of a new bloc.

**Condition** (this text is used if):

- **Not:** Has Federation:
- Target "coalitionOutreachCandidate1" exists OR Target "coalitionOutreachCandidate2" exists OR Target "coalitionOutreachCandidate3" exists OR Target "coalitionOutreachCandidate4" exists OR Target "coalitionOutreachCandidate5" exists

## Description variant 3 of 3

There are currently no known Coalition members we can realistically approach. They may be too loyal, at war, leading their Coalition, or have been approached too recently.

**Condition** (this text is used if):

- **None of these:**
  - Target "coalitionOutreachCandidate1" exists
  - Target "coalitionOutreachCandidate2" exists
  - Target "coalitionOutreachCandidate3" exists
  - Target "coalitionOutreachCandidate4" exists
  - Target "coalitionOutreachCandidate5" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - Has communications with The root scope
    - Has Federation: **yes**
    - Is not federation leader
    - Is at peace
    - **Not:** Is the same as The root scope
    - **Not:** Is In Federation With: Root
    - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
  - Remember this as target *"coalitionOutreachCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - Has communications with The root scope
    - Has Federation: **yes**
    - Is not federation leader
    - Is at peace
    - **None of these:**
      - Is Country: Event Target:CoalitionOutreachCandidate1
      - Is Country: Root
    - **Not:** Is In Federation With: Root
    - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
  - Remember this as target *"coalitionOutreachCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - Has communications with The root scope
    - Has Federation: **yes**
    - Is not federation leader
    - Is at peace
    - **None of these:**
      - Is Country: Event Target:CoalitionOutreachCandidate1
      - Is Country: Event Target:CoalitionOutreachCandidate2
      - Is Country: Root
    - **Not:** Is In Federation With: Root
    - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
  - Remember this as target *"coalitionOutreachCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - Has communications with The root scope
    - Has Federation: **yes**
    - Is not federation leader
    - Is at peace
    - **None of these:**
      - Is Country: Event Target:CoalitionOutreachCandidate1
      - Is Country: Event Target:CoalitionOutreachCandidate2
      - Is Country: Event Target:CoalitionOutreachCandidate3
      - Is Country: Root
    - **Not:** Is In Federation With: Root
    - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
  - Remember this as target *"coalitionOutreachCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - Has communications with The root scope
    - Has Federation: **yes**
    - Is not federation leader
    - Is at peace
    - **None of these:**
      - Is Country: Event Target:CoalitionOutreachCandidate1
      - Is Country: Event Target:CoalitionOutreachCandidate2
      - Is Country: Event Target:CoalitionOutreachCandidate3
      - Is Country: Event Target:CoalitionOutreachCandidate4
      - Is Country: Root
    - **Not:** Is In Federation With: Root
    - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
  - Remember this as target *"coalitionOutreachCandidate5"*

## Options (8)

1. \[coalitionOutreachCandidate1.GetName\].
2. \[coalitionOutreachCandidate2.GetName\].
3. \[coalitionOutreachCandidate3.GetName\].
4. \[coalitionOutreachCandidate4.GetName\].
5. \[coalitionOutreachCandidate5.GetName\].
6. Refresh the List.
7. Back.
8. Exit

## Option 1 of 8: \[coalitionOutreachCandidate1.GetName\].

Button text key: `STH_policy.110.a`

### Requires

The option can only be picked if:

- Is independent
- Is at peace
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **Not:** Country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate1"* is set
- **Target "coalitionOutreachCandidate1":**
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Target "coalitionOutreachCandidate1" exists

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate1"* (720 days)
  - **Target "coalitionOutreachCandidate1":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

### Triggers events

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)

### Flags set

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate1`, `coalition_outreach_recent_offer:@Root`

## Option 2 of 8: \[coalitionOutreachCandidate2.GetName\].

Button text key: `STH_policy.110.b`

### Requires

The option can only be picked if:

- Is independent
- Is at peace
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **Not:** Country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate2"* is set
- **Target "coalitionOutreachCandidate2":**
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Target "coalitionOutreachCandidate2" exists

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate2"* (720 days)
  - **Target "coalitionOutreachCandidate2":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

### Triggers events

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)

### Flags set

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate2`, `coalition_outreach_recent_offer:@Root`

## Option 3 of 8: \[coalitionOutreachCandidate3.GetName\].

Button text key: `STH_policy.110.c`

### Requires

The option can only be picked if:

- Is independent
- Is at peace
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **Not:** Country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate3"* is set
- **Target "coalitionOutreachCandidate3":**
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Target "coalitionOutreachCandidate3" exists

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate3"* (720 days)
  - **Target "coalitionOutreachCandidate3":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

### Triggers events

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)

### Flags set

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate3`, `coalition_outreach_recent_offer:@Root`

## Option 4 of 8: \[coalitionOutreachCandidate4.GetName\].

Button text key: `STH_policy.110.d`

### Requires

The option can only be picked if:

- Is independent
- Is at peace
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **Not:** Country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate4"* is set
- **Target "coalitionOutreachCandidate4":**
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Target "coalitionOutreachCandidate4" exists

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate4"* (720 days)
  - **Target "coalitionOutreachCandidate4":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

### Triggers events

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)

### Flags set

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate4`, `coalition_outreach_recent_offer:@Root`

## Option 5 of 8: \[coalitionOutreachCandidate5.GetName\].

Button text key: `STH_policy.110.e`

### Requires

The option can only be picked if:

- Is independent
- Is at peace
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **Not:** Country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate5"* is set
- **Target "coalitionOutreachCandidate5":**
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Target "coalitionOutreachCandidate5" exists

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate5"* (720 days)
  - **Target "coalitionOutreachCandidate5":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

### Triggers events

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)

### Flags set

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate5`, `coalition_outreach_recent_offer:@Root`

## Option 6 of 8: Refresh the List.

Button text key: `STH_policy.110.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.110](https://www.stnewhorizons.org/ai/events/STH_policy.110.md)

### Triggers events

- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)

## Option 7 of 8: Back.

Button text key: `STH_policy.110.g`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.999](https://www.stnewhorizons.org/ai/events/STH_policy.999.md)

### Triggers events

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)

## Option 8 of 8: Exit

Button text key: `EXIT`

## Triggered By (3)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 11 "Coalition Outreach."
- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - via option 6 "Refresh the List."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 21 "Coalition Outreach."

## Triggers (3)

Events this event fires:

- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - from option 6
- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) - from option 1, option 2, option 3, option 4, option 5
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - from option 7

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) <- **this event**

## Flags set by this event

`coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate1`, `coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate2`, `coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate3`, `coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate4`, `coalition_outreach_cooldown:@event_target:coalitionOutreachCandidate5`, `coalition_outreach_recent_offer:@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

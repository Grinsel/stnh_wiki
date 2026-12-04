# Branch Office Remains Open!

- **Type:** Event
- **ID:** `theFederation.1216`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1216](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Branch Office Remains Open! (text key `theFederation.1216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_branch_office_orion` ([image](https://www.stnewhorizons.org/pictures/branch_office_orion.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

It appears our diplomatic approach has been rejected and the branch office remains open for business.

At this stage we have little option left, but to send in our forces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Target Branch Office World
  - Remember this as target *"target_branch_office_world"*
  - **Branch Office Owner:**
    - Remember this as target *"target_branch_office_owner"*
  - **The owner:**
    - Remember this as target *"target_branch_office_world_owner"*

## Options (3)

1. Send in a Away Team.
2. Send in the Army.
3. Abort the Plan.

## Option 1 of 3: Send in a Away Team.

Button text key: `theFederation.1216.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 499
- Has Unity: Amount: more than 199

### Effects

- Gain Influence -500, Unity -200
- **Enable special project:**
  - Name: Remove Crime Den by Force
  - Location: Event Target:Target Branch Office World Owner.Capital Scope
- **Target "target branch office owner":**
  - Apply opinion modifier *"opinion_broke_commercial_pact"* towards Target "united federation of planets"
- Apply opinion modifier *"opinion_insult"* towards Target "target branch office owner"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 2 of 3: Send in the Army.

Button text key: `theFederation.1216.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 499
- Has Unity: Amount: more than 199

### Effects

- Gain Influence -500, Unity -200
- **Enable special project:**
  - Name: Remove Crime Den by Force
  - Location: Event Target:Target Branch Office World Owner.Capital Scope
- **Target "target branch office owner":**
  - Apply opinion modifier *"opinion_broke_commercial_pact"* towards Target "united federation of planets"
- Apply opinion modifier *"opinion_insult"* towards Target "target branch office owner"

## Option 3 of 3: Abort the Plan.

Button text key: `theFederation.1216.c`

### Effects

- **Target "target branch office world owner":**
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Target "target branch office owner":**
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`) - via option 3 "We will not comply!"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`)
- depth 1: [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`)
- depth 2: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`)
- depth 2: [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

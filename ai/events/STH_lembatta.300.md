# The Acheron Record

- **Type:** Event
- **ID:** `STH_lembatta.300`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.300](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Acheron Record (text key `STH_lembatta.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Two years after we renewed the Ashen Veil quarantine, a delayed Acheron transmission reaches our observatories. It contains the missing testimony of the crews who chose containment over conquest. The Renao ask that their sacrifice be presented faithfully before outside governments turn an incomplete record into a new cause for conflict.

**Condition** (this text is used if):

- Country flag *"lembatta_resolution_quarantine"* is set

## Description variant 2 of 2

Two years after we opened the Ashen Veil archives, fragments of the Acheron record have begun circulating beyond Lembatta. The Renao fear that partial truths will be used to revive the old cycle of accusation and retaliation. Before the wider galaxy turns this history into a weapon, we must decide how the complete record will be handled.

**Condition** (this text is used if):

- Country flag *"lembatta_resolution_archive"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"lembatta_accord_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"lembatta_accord_started"*
- Remove country flag *"lembatta_accord_transparency"*
- Remove country flag *"lembatta_accord_stewardship"*
- Remove country flag *"lembatta_accord_containment"*
- Remove country flag *"lembatta_accord_scientific"*
- Remove country flag *"lembatta_accord_cultural"*
- Remove country flag *"lembatta_accord_security"*
- Remove country flag *"lembatta_accord_provisional"*

## Options (3)

1. Release the authenticated record through the Acheron Observatory.
2. Preserve the crews' testimony under Renao stewardship.
3. Classify the Veil's operational details.

## Option 1 of 3: Release the authenticated record through the Acheron Observatory.

Button text key: `STH_lembatta.300.transparency`

### Shows if

The option is only shown if:

- Country flag *"lembatta_acheron_observatory_complete"* is set
- Country flag *"lembatta_acheron_transmission_studied"* is set

### Effects

- Set country flag *"lembatta_accord_transparency"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.301](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) after 720 days

### Triggers events

- [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)

### Flags set

`lembatta_accord_transparency`

## Option 2 of 3: Preserve the crews' testimony under Renao stewardship.

Button text key: `STH_lembatta.300.stewardship`

### Effects

- Set country flag *"lembatta_accord_stewardship"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.301](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) after 720 days

### Triggers events

- [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)

### Flags set

`lembatta_accord_stewardship`

## Option 3 of 3: Classify the Veil's operational details.

Button text key: `STH_lembatta.300.containment`

### Effects

- Set country flag *"lembatta_accord_containment"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.301](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) after 720 days

### Triggers events

- [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)

### Flags set

`lembatta_accord_containment`

## Triggered By (1)

Events that fire this event:

- [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`) - via option 1 "Renew the quarantine and preserve their sacrifice.", option 2 "Open the archives and extract what can be learned."

## Triggers (1)

Events this event fires:

- [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`) <- **this event**
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

## Flags set by this event

`lembatta_accord_containment`, `lembatta_accord_started`, `lembatta_accord_stewardship`, `lembatta_accord_transparency`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

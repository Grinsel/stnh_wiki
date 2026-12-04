# The Renao Delegation

- **Type:** Event
- **ID:** `STH_lembatta.301`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.301](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Renao Delegation (text key `STH_lembatta.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The authenticated Acheron record has reached scholars and governments beyond Lembatta. Interest is immediate, but so is political pressure. The Renao delegation proposes a joint charter before curiosity and fear turn the Cluster into a prize to be contested.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_transparency"* is set

## Description variant 2 of 3

The Renao delegation arrives with preserved witness accounts, medical records, and field journals from the first expedition. They do not ask us to forget the danger of the Veil. They ask us to recognise that people, not technology, bore its cost.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_stewardship"* is set

## Description variant 3 of 3

Our decision to retain classified operational details has reassured cautious voices, but it has also left the Renao worried that Lembatta will become another secret military frontier. Their delegation asks for a formal compact defining what may be studied, defended, and shared.

**Condition** (this text is used if):

- Country flag *"lembatta_accord_containment"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of these:**
    - Country flag *"lembatta_accord_transparency"* is set
    - Country flag *"lembatta_accord_stewardship"* is set
    - Country flag *"lembatta_accord_containment"* is set
- **Then do:**
  - Set country flag *"lembatta_accord_stewardship"*

## Options (4)

1. Form a joint scientific stewardship charter.
2. Establish a cultural and humanitarian partnership.
3. Establish a tightly supervised security charter.
4. Continue the provisional stewardship arrangement.

## Option 1 of 4: Form a joint scientific stewardship charter.

Button text key: `STH_lembatta.301.scientific`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_transparency"* is set
- Country flag *"lembatta_acheron_observatory_complete"* is set
- Country flag *"lembatta_acheron_transmission_studied"* is set

### Effects

- Set country flag *"lembatta_accord_scientific"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.302](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) after 720 days

### Triggers events

- [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)

### Flags set

`lembatta_accord_scientific`

## Option 2 of 4: Establish a cultural and humanitarian partnership.

Button text key: `STH_lembatta.301.cultural`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_stewardship"* is set
- Country flag *"lembatta_acheron_transmission_memorialized"* is set OR Country flag *"lembatta_sable_moon_digsite_complete"* is set OR Country flag *"lembatta_havenfall_monitor_complete"* is set

### Effects

- Set country flag *"lembatta_accord_cultural"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.302](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) after 720 days

### Triggers events

- [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)

### Flags set

`lembatta_accord_cultural`

## Option 3 of 4: Establish a tightly supervised security charter.

Button text key: `STH_lembatta.301.security`

### Shows if

The option is only shown if:

- Country flag *"lembatta_accord_containment"* is set
- Country flag *"lembatta_veil_relay_operation_complete"* is set
- Country flag *"lembatta_veil_navigation_decoded"* is set OR Country flag *"lembatta_veil_navigation_salvaged"* is set

### Effects

- Set country flag *"lembatta_accord_security"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.302](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) after 720 days

### Triggers events

- [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)

### Flags set

`lembatta_accord_security`

## Option 4 of 4: Continue the provisional stewardship arrangement.

Button text key: `STH_lembatta.301.provisional`

### Effects

- Set country flag *"lembatta_accord_provisional"*
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.302](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) after 720 days

### Triggers events

- [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)

### Flags set

`lembatta_accord_provisional`

## Triggered By (1)

Events that fire this event:

- [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`) - via option 1 "Release the authenticated record through the Acheron Observatory.", option 2 "Preserve the crews' testimony under Renao stewardship.", option 3 "Classify the Veil's operational details."

## Triggers (1)

Events this event fires:

- [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`) <- **this event**
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

## Flags set by this event

`lembatta_accord_cultural`, `lembatta_accord_provisional`, `lembatta_accord_scientific`, `lembatta_accord_security`, `lembatta_accord_stewardship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

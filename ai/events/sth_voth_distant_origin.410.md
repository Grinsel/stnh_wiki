# War Councils of the Ministry

- **Type:** Event
- **ID:** `sth_voth_distant_origin.410`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.410](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.410)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** War Councils of the Ministry (text key `sth_voth_distant_origin.410.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The Ministry has begun modelling Earth's defenses, its political alliances, and the wider consequences of Voth action. Every scenario points to the same conclusion: if the cradle is to be reclaimed, preparation must begin long before the first ultimatum is spoken aloud.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_reclamation"* is set
- Country flag *"sth_voth_reclamation_arc_started"* is set
- **Not:** Country flag *"sth_voth_cradle_reclaimed"* is set
- **Not:** Country flag *"sth_voth_sacred_armada_preparations"* is set
- **Not:** Country flag *"sth_voth_cradle_occupation_doctrine"* is set
- **Not:** Country flag *"sth_voth_reclamation_intelligence_preparations"* is set

## Options (3)

1. Expand the Sacred Armada.
2. Prepare occupation doctrine.
3. Exploit the uncertainty.

## Option 1 of 3: Expand the Sacred Armada.

Button text key: `sth_voth_distant_origin.410.a`

### Effects

- Remove country flag *"sth_voth_cradle_occupation_doctrine"*
- Remove country flag *"sth_voth_reclamation_intelligence_preparations"*
- Remove modifier **"Cradle Occupation Doctrine"**
- Remove modifier **"Reclamation Intelligence Preparations"**
- Set country flag *"sth_voth_sacred_armada_preparations"*
- Remove modifier **"Sacred Armada Preparations"**
- Apply modifier **"Sacred Armada Preparations"** for 7200 days
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Alloys +300, Unity +50
- Trigger event [sth_voth_distant_origin.420](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) after 240 days

### Triggers events

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)

### Flags set

`sth_voth_sacred_armada_preparations`

## Option 2 of 3: Prepare occupation doctrine.

Button text key: `sth_voth_distant_origin.410.b`

### Effects

- Remove country flag *"sth_voth_sacred_armada_preparations"*
- Remove country flag *"sth_voth_reclamation_intelligence_preparations"*
- Remove modifier **"Sacred Armada Preparations"**
- Remove modifier **"Reclamation Intelligence Preparations"**
- Set country flag *"sth_voth_cradle_occupation_doctrine"*
- Remove modifier **"Cradle Occupation Doctrine"**
- Apply modifier **"Cradle Occupation Doctrine"** for 7200 days
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Unity +100
- Trigger event [sth_voth_distant_origin.420](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) after 240 days

### Triggers events

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)

### Flags set

`sth_voth_cradle_occupation_doctrine`

## Option 3 of 3: Exploit the uncertainty.

Button text key: `sth_voth_distant_origin.410.c`

### Effects

- Remove country flag *"sth_voth_sacred_armada_preparations"*
- Remove country flag *"sth_voth_cradle_occupation_doctrine"*
- Remove modifier **"Sacred Armada Preparations"**
- Remove modifier **"Cradle Occupation Doctrine"**
- Set country flag *"sth_voth_reclamation_intelligence_preparations"*
- Remove modifier **"Reclamation Intelligence Preparations"**
- Apply modifier **"Reclamation Intelligence Preparations"** for 7200 days
- Gain Influence +75, Unity +50
- Trigger event [sth_voth_distant_origin.420](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) after 240 days

### Triggers events

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)

### Flags set

`sth_voth_reclamation_intelligence_preparations`

## Triggered By (1)

Events that fire this event:

- [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`) - via option 1 "Prepare a sacred mandate.", option 2 "Frame the claim as custodianship.", option 3 "Build the case before the fleet moves."

## Triggers (1)

Events this event fires:

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`)
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`) <- **this event**
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

## Flags set by this event

`sth_voth_cradle_occupation_doctrine`, `sth_voth_reclamation_intelligence_preparations`, `sth_voth_sacred_armada_preparations`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Doctrine Eternal

- **Type:** Event
- **ID:** `sth_voth_distant_origin.600`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.600](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** Doctrine Eternal (text key `sth_voth_distant_origin.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The Ministry has reached its final conclusion. Truth without order is dissolution. The evidence of the Distant Origin will not be allowed to reorder Voth civilisation. It will be sealed, recast, or used to destroy those who would elevate memory above doctrine.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_doctrine_eternal"* is set
- Country flag *"sth_voth_doctrine_arc_started"* is set
- **Not:** Country flag *"sth_voth_doctrine_eternal_completed"* is set
- **Not:** Country flag *"sth_voth_distant_origin_evidence_sealed"* is set
- **Not:** Country flag *"sth_voth_origin_recast_as_doctrine"* is set
- **Not:** Country flag *"sth_voth_origin_heretics_discredited"* is set

## Options (3)

1. Seal away the evidence.
2. Rewrite the truth.
3. Discredit the heretics.

## Option 1 of 3: Seal away the evidence.

Button text key: `sth_voth_distant_origin.600.a`

### Effects

- Remove modifier **"Evidence Sealed"**
- Remove modifier **"Origin Recast as Doctrine"**
- Remove modifier **"Heretics Discredited"**
- Set country flag *"sth_voth_distant_origin_evidence_sealed"*
- Apply modifier **"Evidence Sealed"** for 3600 days
- Gain Unity +200
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Trigger event [sth_voth_distant_origin.610](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) after 180 days

### Triggers events

- [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)

### Flags set

`sth_voth_distant_origin_evidence_sealed`

## Option 2 of 3: Rewrite the truth.

Button text key: `sth_voth_distant_origin.600.b`

### Effects

- Remove modifier **"Evidence Sealed"**
- Remove modifier **"Origin Recast as Doctrine"**
- Remove modifier **"Heretics Discredited"**
- Set country flag *"sth_voth_origin_recast_as_doctrine"*
- Apply modifier **"Origin Recast as Doctrine"** for 3600 days
- Gain Unity +175, Society Research +100
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Trigger event [sth_voth_distant_origin.610](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) after 180 days

### Triggers events

- [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)

### Flags set

`sth_voth_origin_recast_as_doctrine`

## Option 3 of 3: Discredit the heretics.

Button text key: `sth_voth_distant_origin.600.c`

### Effects

- Remove modifier **"Evidence Sealed"**
- Remove modifier **"Origin Recast as Doctrine"**
- Remove modifier **"Heretics Discredited"**
- Set country flag *"sth_voth_origin_heretics_discredited"*
- Apply modifier **"Heretics Discredited"** for 3600 days
- Gain Unity +150
- Set variable *"sth_voth_doctrine_pressure"* = 2
- Trigger event [sth_voth_distant_origin.610](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) after 180 days

### Triggers events

- [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)

### Flags set

`sth_voth_origin_heretics_discredited`

## Triggers (1)

Events this event fires:

- [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`) <- **this event**
- depth 1: [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)
- depth 2: [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)
- depth 3: [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`)

## Flags set by this event

`sth_voth_distant_origin_evidence_sealed`, `sth_voth_origin_heretics_discredited`, `sth_voth_origin_recast_as_doctrine`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

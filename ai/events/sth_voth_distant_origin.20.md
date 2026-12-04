# The Missing Cradle

- **Type:** Event
- **ID:** `sth_voth_distant_origin.20`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.20](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Missing Cradle (text key `sth_voth_distant_origin.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin_2` ([image](https://www.stnewhorizons.org/pictures/voth_origin_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

Comparative work between migration chants, genetic ledgers, and ceremonial star maps has exposed an absence at the heart of Voth tradition. Every model still points toward an original cradle-world, yet none of the sanctioned records can place it. If the cradle existed, it was removed from doctrine long before the Great Journey became sacred history.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_distant_origin_chain_started"* is set

## Options (3)

1. Cross-reference every migration record we possess.
2. Affirm the canon and condemn these drafts.
3. Commission scouts to prepare for future reclamation.

## Option 1 of 3: Cross-reference every migration record we possess.

Button text key: `sth_voth_distant_origin.20.a`

### Effects

- Set variable *"sth_voth_origin_truth_progress"* = 2
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Society Research +250, Unity +25
- Apply modifier **"Uneasiness in the society"** for 2400 days
- Trigger event [sth_voth_distant_origin.30](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) after 50 days (random delay up to 10 days)

### Triggers events

- [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`)

## Option 2 of 3: Affirm the canon and condemn these drafts.

Button text key: `sth_voth_distant_origin.20.b`

### Effects

- Set variable *"sth_voth_doctrine_pressure"* = 2
- Gain Unity +150
- Apply modifier **"Clerical edict"** for 2400 days
- Trigger event [sth_voth_distant_origin.30](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) after 50 days (random delay up to 10 days)

### Triggers events

- [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`)

## Option 3 of 3: Commission scouts to prepare for future reclamation.

Button text key: `sth_voth_distant_origin.20.c`

### Effects

- Set variable *"sth_voth_reclamation_pressure"* = 2
- Gain Influence +100, Alloys +500
- Trigger event [sth_voth_distant_origin.30](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) after 50 days (random delay up to 10 days)

### Triggers events

- [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`)

## Triggered By (1)

Events that fire this event:

- [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`) - via option 1 "Assign more researchers to the fossil records.", option 2 "Seal the disputed vaults and suppress the speculation.", option 3 "Expand security patrols around the archive decks."

## Triggers (1)

Events this event fires:

- [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`)
- depth 1: [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`) <- **this event**
- depth 2: [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

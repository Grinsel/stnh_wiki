# The Great Remembering

- **Type:** Event
- **ID:** `sth_voth_distant_origin.300`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.300](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Great Remembering (text key `sth_voth_distant_origin.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

With the verdict rendered, the Ministry can no longer treat the Distant Origin as contamination. What was hidden must be recatalogued, taught, and carefully reintroduced into Voth life. The first question is how this truth should be opened to our own people.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_remembrance"* is set
- Country flag *"sth_voth_remembrance_arc_started"* is set
- **Not:** Country flag *"sth_voth_archives_opened"* is set
- **Not:** Country flag *"sth_voth_doctrine_reconciled"* is set
- **Not:** Country flag *"sth_voth_public_preparation"* is set

## Options (3)

1. Open the sealed archives.
2. Rebuild doctrine around the evidence.
3. Prepare the people slowly.

## Option 1 of 3: Open the sealed archives.

Button text key: `sth_voth_distant_origin.300.a`

### Effects

- Remove country flag *"sth_voth_doctrine_reconciled"*
- Remove country flag *"sth_voth_public_preparation"*
- Remove modifier **"Reconciled Doctrine"**
- Remove modifier **"Civic Preparation"**
- Set country flag *"sth_voth_archives_opened"*
- Remove modifier **"Open Archives"**
- Apply modifier **"Open Archives"** for 7200 days
- Set variable *"sth_voth_origin_truth_progress"* = 1
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Society Research +250, Physics Research +150, Unity +50
- Trigger event [sth_voth_distant_origin.310](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) after 180 days

### Triggers events

- [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)

### Flags set

`sth_voth_archives_opened`

## Option 2 of 3: Rebuild doctrine around the evidence.

Button text key: `sth_voth_distant_origin.300.b`

### Effects

- Remove country flag *"sth_voth_archives_opened"*
- Remove country flag *"sth_voth_public_preparation"*
- Remove modifier **"Open Archives"**
- Remove modifier **"Civic Preparation"**
- Set country flag *"sth_voth_doctrine_reconciled"*
- Remove modifier **"Reconciled Doctrine"**
- Apply modifier **"Reconciled Doctrine"** for 7200 days
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Unity +200
- Trigger event [sth_voth_distant_origin.310](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) after 180 days

### Triggers events

- [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)

### Flags set

`sth_voth_doctrine_reconciled`

## Option 3 of 3: Prepare the people slowly.

Button text key: `sth_voth_distant_origin.300.c`

### Effects

- Remove country flag *"sth_voth_archives_opened"*
- Remove country flag *"sth_voth_doctrine_reconciled"*
- Remove modifier **"Open Archives"**
- Remove modifier **"Reconciled Doctrine"**
- Set country flag *"sth_voth_public_preparation"*
- Remove modifier **"Civic Preparation"**
- Apply modifier **"Civic Preparation"** for 7200 days
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Unity +150, Energy Credits +200, Supplies +150
- Trigger event [sth_voth_distant_origin.310](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) after 180 days

### Triggers events

- [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)

### Flags set

`sth_voth_public_preparation`

## Triggers (1)

Events this event fires:

- [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`) <- **this event**
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

## Flags set by this event

`sth_voth_archives_opened`, `sth_voth_doctrine_reconciled`, `sth_voth_public_preparation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

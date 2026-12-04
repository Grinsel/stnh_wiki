# The Distant Origin Institute

- **Type:** Event
- **ID:** `sth_voth_distant_origin.310`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.310](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Distant Origin Institute (text key `sth_voth_distant_origin.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin_2` ([image](https://www.stnewhorizons.org/pictures/voth_origin_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

What began as a forbidden line of inquiry now demands an institution of its own. Geneticists, historians, stellar cartographers, and archivists are all pressing for resources. The Ministry must decide what form the new Distant Origin Institute will take.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_remembrance"* is set
- Country flag *"sth_voth_remembrance_arc_started"* is set
- **Not:** Country flag *"sth_voth_distant_origin_institute_science"* is set
- **Not:** Country flag *"sth_voth_distant_origin_institute_civic"* is set
- **Not:** Country flag *"sth_voth_distant_origin_institute_logistics"* is set

## Options (3)

1. Make it a scientific institute.
2. Make it a civil archive.
3. Make it a logistical ministry.

## Option 1 of 3: Make it a scientific institute.

Button text key: `sth_voth_distant_origin.310.a`

### Effects

- Remove country flag *"sth_voth_distant_origin_institute_civic"*
- Remove country flag *"sth_voth_distant_origin_institute_logistics"*
- Remove modifier **"Distant Origin Institute"**
- Remove modifier **"Distant Origin Institute: Civil Archive"**
- Remove modifier **"Distant Origin Institute: Logistical Ministry"**
- Set country flag *"sth_voth_distant_origin_institute_science"*
- Set variable *"sth_voth_origin_truth_progress"* = 1
- Gain Society Research +250, Physics Research +250
- Trigger event [sth_voth_distant_origin.319](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) after 240 days

### Triggers events

- [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)

### Flags set

`sth_voth_distant_origin_institute_science`

## Option 2 of 3: Make it a civil archive.

Button text key: `sth_voth_distant_origin.310.b`

### Effects

- Remove country flag *"sth_voth_distant_origin_institute_science"*
- Remove country flag *"sth_voth_distant_origin_institute_logistics"*
- Remove modifier **"Distant Origin Institute"**
- Remove modifier **"Distant Origin Institute: Civil Archive"**
- Remove modifier **"Distant Origin Institute: Logistical Ministry"**
- Set country flag *"sth_voth_distant_origin_institute_civic"*
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Unity +250
- Trigger event [sth_voth_distant_origin.319](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) after 240 days

### Triggers events

- [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)

### Flags set

`sth_voth_distant_origin_institute_civic`

## Option 3 of 3: Make it a logistical ministry.

Button text key: `sth_voth_distant_origin.310.c`

### Effects

- Remove country flag *"sth_voth_distant_origin_institute_science"*
- Remove country flag *"sth_voth_distant_origin_institute_civic"*
- Remove modifier **"Distant Origin Institute"**
- Remove modifier **"Distant Origin Institute: Civil Archive"**
- Remove modifier **"Distant Origin Institute: Logistical Ministry"**
- Set country flag *"sth_voth_distant_origin_institute_logistics"*
- Gain Energy Credits +250, Minerals +250
- Trigger event [sth_voth_distant_origin.319](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) after 240 days

### Triggers events

- [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)

### Flags set

`sth_voth_distant_origin_institute_logistics`

## Triggered By (1)

Events that fire this event:

- [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`) - via option 1 "Open the sealed archives.", option 2 "Rebuild doctrine around the evidence.", option 3 "Prepare the people slowly."

## Triggers (1)

Events this event fires:

- [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`) <- **this event**
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

## Flags set by this event

`sth_voth_distant_origin_institute_civic`, `sth_voth_distant_origin_institute_logistics`, `sth_voth_distant_origin_institute_science`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

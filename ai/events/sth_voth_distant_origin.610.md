# The Silence of the Archives

- **Type:** Event
- **ID:** `sth_voth_distant_origin.610`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.610](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.610)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Silence of the Archives (text key `sth_voth_distant_origin.610.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

Researchers, archivists, navigators, and expedition officers are being ordered to surrender every surviving record. Some comply with relief. Some protest in private. Some quietly attempt to preserve fragments of what was found before the silence hardens into law.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_doctrine_eternal"* is set
- Country flag *"sth_voth_doctrine_arc_started"* is set
- **Not:** Country flag *"sth_voth_doctrine_eternal_completed"* is set
- Country flag *"sth_voth_distant_origin_evidence_sealed"* is set OR Country flag *"sth_voth_origin_recast_as_doctrine"* is set OR Country flag *"sth_voth_origin_heretics_discredited"* is set
- **Not:** Country flag *"sth_voth_distant_origin_archives_purged"* is set
- **Not:** Country flag *"sth_voth_distant_origin_archives_sealed"* is set
- **Not:** Country flag *"sth_voth_distant_origin_classified_copy"* is set

## Options (3)

1. Purge the evidence.
2. Seal away the evidence.
3. Let loyal scholars preserve a classified copy.

## Option 1 of 3: Purge the evidence.

Button text key: `sth_voth_distant_origin.610.a`

### Effects

- Remove modifier **"Archives Purged"**
- Remove modifier **"Archived Sealed"**
- Remove modifier **"Classified Origin Copy"**
- Set country flag *"sth_voth_distant_origin_archives_purged"*
- Apply modifier **"Archives Purged"** for 3600 days
- Gain Unity +250
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Trigger event [sth_voth_distant_origin.620](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) after 240 days

### Triggers events

- [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)

### Flags set

`sth_voth_distant_origin_archives_purged`

## Option 2 of 3: Seal away the evidence.

Button text key: `sth_voth_distant_origin.610.b`

### Effects

- Remove modifier **"Archives Purged"**
- Remove modifier **"Archived Sealed"**
- Remove modifier **"Classified Origin Copy"**
- Set country flag *"sth_voth_distant_origin_archives_sealed"*
- Apply modifier **"Archived Sealed"** for 3600 days
- Gain Unity +175
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Trigger event [sth_voth_distant_origin.620](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) after 240 days

### Triggers events

- [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)

### Flags set

`sth_voth_distant_origin_archives_sealed`

## Option 3 of 3: Let loyal scholars preserve a classified copy.

Button text key: `sth_voth_distant_origin.610.c`

### Effects

- Remove modifier **"Archives Purged"**
- Remove modifier **"Archived Sealed"**
- Remove modifier **"Classified Origin Copy"**
- Set country flag *"sth_voth_distant_origin_classified_copy"*
- Apply modifier **"Classified Origin Copy"** for 3600 days
- Gain Unity +100, Society Research +200
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Trigger event [sth_voth_distant_origin.620](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) after 240 days

### Triggers events

- [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)

### Flags set

`sth_voth_distant_origin_classified_copy`

## Triggered By (1)

Events that fire this event:

- [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`) - via option 1 "Seal away the evidence.", option 2 "Rewrite the truth.", option 3 "Discredit the heretics."

## Triggers (1)

Events this event fires:

- [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`)
- depth 1: [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`) <- **this event**
- depth 2: [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)
- depth 3: [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`)

## Flags set by this event

`sth_voth_distant_origin_archives_purged`, `sth_voth_distant_origin_archives_sealed`, `sth_voth_distant_origin_classified_copy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

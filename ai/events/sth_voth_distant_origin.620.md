# A Stable Lie

- **Type:** Event
- **ID:** `sth_voth_distant_origin.620`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.620](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.620)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** A Stable Lie (text key `sth_voth_distant_origin.620.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The public crisis has passed. The Ministry's judgement has been accepted, enforced, and woven back into the machinery of Voth order. The Distant Origin has not been disproven, but it has been buried beneath certainty, silence, and the disciplined weight of doctrine.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_doctrine_eternal"* is set
- Country flag *"sth_voth_doctrine_arc_started"* is set
- **Not:** Country flag *"sth_voth_doctrine_eternal_completed"* is set
- Country flag *"sth_voth_distant_origin_archives_purged"* is set OR Country flag *"sth_voth_distant_origin_archives_sealed"* is set OR Country flag *"sth_voth_distant_origin_classified_copy"* is set

## Options (1)

1. Doctrine endures.

## Option 1 of 1: Doctrine endures.

Button text key: `sth_voth_distant_origin.620.a`

### Effects

- Set country flag *"sth_voth_doctrine_eternal_completed"*
- Remove modifier **"Evidence Sealed"**
- Remove modifier **"Origin Recast as Doctrine"**
- Remove modifier **"Heretics Discredited"**
- Remove modifier **"Archives Purged"**
- Remove modifier **"Archived Sealed"**
- Remove modifier **"Classified Origin Copy"**
- Remove modifier **"Doctrine Eternal Completed"**
- Apply modifier **"Doctrine Eternal Completed"** for -1 days
- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - **If the following is true:**
    - Target "sth voth distant origin earth owner" exists
    - **Not:** Is the same as Target "sth voth distant origin earth owner"
  - **Then do:**
    - **Target "sth voth distant origin earth owner":**
      - Trigger event [sth_voth_distant_origin.621](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) after 15 days

### Triggers events

- [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`)

### Flags set

`sth_voth_doctrine_eternal_completed`

## Triggered By (1)

Events that fire this event:

- [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`) - via option 1 "Purge the evidence.", option 2 "Seal away the evidence.", option 3 "Let loyal scholars preserve a classified copy."

## Triggers (1)

Events this event fires:

- [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`)
- depth 1: [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)
- depth 2: [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`) <- **this event**
- depth 3: [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`)

## Flags set by this event

`sth_voth_doctrine_eternal_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

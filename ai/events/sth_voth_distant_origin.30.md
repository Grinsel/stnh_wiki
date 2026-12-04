# The Heresy Index

- **Type:** Event
- **ID:** `sth_voth_distant_origin.30`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.30](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Heresy Index (text key `sth_voth_distant_origin.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The Ministry of Doctrine has begun cataloguing every forbidden thesis touching on ancestral memory, fossil drift, and the missing cradle. Instead of smothering debate, the new index has revealed how many scholars, archivists, and navigators have independently reached the same conclusion: too many fragments of our beginning do not fit the story we have been told.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_distant_origin_chain_started"* is set

## Options (3)

1. Open a sanctioned review of the evidence.
2. Publish the index as a warning to all dissidents.
3. Redirect resources toward security and recovery planning.

## Option 1 of 3: Open a sanctioned review of the evidence.

Button text key: `sth_voth_distant_origin.30.a`

### Effects

- Set variable *"sth_voth_origin_truth_progress"* = 2
- Set variable *"sth_voth_remembrance_pressure"* = 2
- Gain Society Research +150, Physics Research +100, Unity +50
- Apply modifier **"Uneasiness in the society"** for 3000 days

## Option 2 of 3: Publish the index as a warning to all dissidents.

Button text key: `sth_voth_distant_origin.30.b`

### Effects

- Set variable *"sth_voth_doctrine_pressure"* = 2
- Gain Unity +150
- Apply modifier **"Clerical edict"** for 3000 days
- Apply modifier **"Clerical edict research slowdown"** for 3000 days

## Option 3 of 3: Redirect resources toward security and recovery planning.

Button text key: `sth_voth_distant_origin.30.c`

### Effects

- Set variable *"sth_voth_reclamation_pressure"* = 2
- Gain Influence +100, Alloys +500, Energy Credits +200

## Triggered By (1)

Events that fire this event:

- [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`) - via option 1 "Cross-reference every migration record we possess.", option 2 "Affirm the canon and condemn these drafts.", option 3 "Commission scouts to prepare for future reclamation."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`)
- depth 1: [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`)
- depth 2: [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

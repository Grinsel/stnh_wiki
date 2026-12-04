# House Feud Ended

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.170`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.170](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** House Feud Ended (text key `STH_klingon_mechanics.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have put aside their former grievances and proclaimed an end to the feud that had consumed much of their combined resources.

## Description variant 2 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have put aside their former grievances and proclaimed an end to the feud that had consumed much of their combined resources.

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists
- Has valid civic: **Great Houses**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.170.a`

**Tooltip:** *The feud between \[From.GetName\] and \[FromFrom.GetName\] has ended.* (key `STH_klingon_mechanics.170.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Remove Relation Flag:**
      - Who: Root.Fromfrom
      - Flag: HouseFeud
  - **The source:**
    - **Remove Opinion Modifier:**
      - Who: Root.Fromfrom
      - Modifier: Feuding Houses
  - **The source:**
    - Remove country flag *"has_house_feud"*
    - Set country flag *"house_recent_relationship_change"* (100 days)
  - **The source's source:**
    - **Remove Relation Flag:**
      - Who: Root.From
      - Flag: HouseFeud
  - **The source's source:**
    - **Remove Opinion Modifier:**
      - Who: Root.From
      - Modifier: Feuding Houses
  - **The source's source:**
    - Remove country flag *"has_house_feud"*
    - Set country flag *"house_recent_relationship_change"* (100 days)

### Flags set

`house_recent_relationship_change`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.169`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.169.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.169`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.169.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.169`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.169.md)
- depth 1: [House Feud Ended](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.170.md) (`STH_klingon_mechanics_new.170`) <- **this event**

## Flags set by this event

`house_recent_relationship_change`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

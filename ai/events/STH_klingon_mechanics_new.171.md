# House feud heats up again

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.171`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.171](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.171)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** House feud heats up again (text key `STH_klingon_mechanics.171.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

After initially showing signs of cooling down tensions between the \[From.GetName\] and \[FromFrom.GetName\] have escalated back up following a perceived insult toward Epetai \[FromFrom.Leader.GetName\] by the \[From.GetName\]'s resident war poet.

Declaring a formal feud, many believe hostilities to be inevitable.

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `STH_klingon_mechanics.171.a`

**Tooltip:** *\[From.GetName\] and \[FromFrom.GetName\] are now feuding. This may break out into war between the Houses.* (key `STH_klingon_mechanics.164.b.tooltip`)

### Effects

- **The source:**
  - **Set Relation Flag:**
    - Who: Fromfrom
    - Flag: HouseFeud
- **The source:**
  - Apply opinion modifier *"opinion_house_feud"* towards The source's source
- **The source:**
  - Set country flag *"has_house_feud"*
- **The source's source:**
  - **Set Relation Flag:**
    - Who: Root.From
    - Flag: HouseFeud
- **The source's source:**
  - Apply opinion modifier *"opinion_house_feud"* towards The root scope -> The source
- **The source's source:**
  - Set country flag *"has_house_feud"*

### Flags set

`has_house_feud`

## Triggered By (1)

Events that fire this event:

- [Feuding Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md) (`STH_klingon_mechanics_new.164`) - via option 1 "Attempt to intervene to stop the feud."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md)
- depth 1: [Feuding Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md) (`STH_klingon_mechanics_new.164`)
- depth 2: [House feud heats up again](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) (`STH_klingon_mechanics_new.171`) <- **this event**

## Flags set by this event

`has_house_feud`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

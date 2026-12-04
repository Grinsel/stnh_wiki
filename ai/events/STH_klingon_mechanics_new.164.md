# Feuding Houses

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.164`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.164](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.164)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Feuding Houses (text key `STH_klingon_mechanics.164.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Tensions between the \[From.GetName\] and \[FromFrom.GetName\] have escalated following a perceived insult toward Epetai \[FromFrom.Leader.GetName\] by the \[From.GetName\]'s resident war poet.

Declaring a formal feud, many believe hostilities to be inevitable.

## Description variant 2 of 3

Tensions between the \[From.GetName\] and \[FromFrom.GetName\] have escalated following a perceived insult toward the eldest cousin of \[From.Leader.GetName\] by the niece of \[FromFrom.Leader.GetName\], with embarrassing details of a failed courtship being circulated across \[Root.Owner.Capital.GetName\].

With both houses declaring a formal feud, many believe hostilities to be inevitable.

## Description variant 3 of 3

Tensions between the \[From.GetName\] and \[FromFrom.GetName\] have escalated following an accusation that a Sutai in the service of the \[FromFrom.GetName\] has used the threat of rent increases to intimidate a number of shipyard workers pledged to the \[From.GetName\] in an area of \[Root.Owner.Capital.GetName\] where the $great_house_scientist$ owned several buildings.

The insinuation of underhandedness has infuriated Epetai \[FromFrom.Leader.GetName\] and the entire \[FromFrom.GetName\]. Declaring a formal feud, many believe hostilities to be inevitable.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- The source exists
- The source's source exists
- **The source:**
  - **Not:** Is the same as The root scope -> The source's source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"feud_1"*
- **The source's source:**
  - Remember this as target *"feud_2"*

## Options (2)

1. Attempt to intervene to stop the feud.
2. Houses can defend their own honour.

## Option 1 of 2: Attempt to intervene to stop the feud.

Button text key: `STH_klingon_mechanics.164.a`

**Tooltip:** *The Council will spend influence to stop the feud between \[From.GetName\] and \[FromFrom.GetName\] before it intensifies into war.* (key `STH_klingon_mechanics.164.a.tooltip`)

### Effects

- **If the following is true:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 3
    - **FROMFROM:**
      - Owned planets: at least 3
  - **All of:**
    - **The root scope:**
      - Has Influence: Amount: at least 450
      - Has Energy Credits: Amount: at least 450
- **Then do:**
  - **The root scope:**
    - Colossal Fixed Influence Cost: **yes**
  - **The root scope:**
    - Large Fixed Energy Cost: **yes**
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: at least 1
    - **FROMFROM:**
      - Owned planets: at least 1
  - **The root scope:**
    - Has Influence: Amount: at least 300
    - Has Energy Credits: Amount: at least 300
- **Then do:**
  - **The root scope:**
    - Huge Fixed Influence Cost: **yes**
  - **The root scope:**
    - Gain Energy Credits -300
- **Otherwise, if:**
  - **Any one of:**
    - **FROM:**
      - Owned planets: fewer than 1
    - **FROMFROM:**
      - Owned planets: fewer than 1
  - **All of:**
    - **The root scope:**
      - Has Influence: Amount: at least 150
      - Has Energy Credits: Amount: at least 150
- **Then do:**
  - **The root scope:**
    - Large Fixed Influence Cost: **yes**
  - **The root scope:**
    - Gain Energy Credits -150
- **Randomly choose one of:**
  - **80:**
    - **The source:**
      - Set country flag *"klingon_forced_peace"* (600 days)
    - **The source's source:**
      - Set country flag *"klingon_forced_peace"* (600 days)
  - **20:**
    - Trigger event [STH_klingon_mechanics_new.171](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) after 20 days (random delay up to 5 days)

### Triggers events

- [House feud heats up again](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) (`STH_klingon_mechanics_new.171`)

### Flags set

`klingon_forced_peace`

## Option 2 of 2: Houses can defend their own honour.

Button text key: `STH_klingon_mechanics.164.b`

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

- [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [House feud heats up again](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) (`STH_klingon_mechanics_new.171`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.163`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.163.md)
- depth 1: [Feuding Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.164.md) (`STH_klingon_mechanics_new.164`) <- **this event**
- depth 2: [House feud heats up again](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.171.md) (`STH_klingon_mechanics_new.171`)

## Flags set by this event

`has_house_feud`, `klingon_forced_peace`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

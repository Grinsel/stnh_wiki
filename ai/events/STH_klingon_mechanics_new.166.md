# Allied Houses

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.166`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.166](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.166)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Allied Houses (text key `STH_klingon_mechanics.166.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The \[From.GetName\] and \[FromFrom.GetName\] have turned a grudging respect into an enduring friendship. Furthermore, several marriages among junior members of both houses have solidified the relationship into an all but formal alliance.

## Description variant 2 of 3

The \[From.GetName\] and \[FromFrom.GetName\] have turned a grudging respect into an enduring friendship. The defence of a \[FromFrom.GetName\] militia officer by a \[From.GetName\] swordsmith against a gang of thugs on the streets of \[Root.Owner.Capital.GetName\] has solidified the relationship into an all but formal alliance.

## Description variant 3 of 3

The \[From.GetName\] and \[FromFrom.GetName\] have turned a grudging respect into an enduring friendship. A well received performance of the opera 'Aktuh and Maylota' performed by famed singers from both houses seems to signify the relationship has solidified into an all but formal alliance.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- The source exists
- The source's source exists
- **The source:**
  - **Not:** Is the same as The root scope -> The source's source

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.166.a`

**Tooltip:** *\[From.GetName\] and \[FromFrom.GetName\] are now friends, and will aid one another.* (key `STH_klingon_mechanics.166.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set country flag *"house_alliance"*
    - **Set Relation Flag:**
      - Who: Root.Fromfrom
      - Flag: HouseAlliance
  - **The root scope -> The source's source:**
    - Set country flag *"house_alliance"*
    - **Set Relation Flag:**
      - Who: Root.From
      - Flag: HouseAlliance

### Flags set

`house_alliance`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.165`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.165.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.165`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.165.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.165`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.165.md)
- depth 1: [Allied Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.166.md) (`STH_klingon_mechanics_new.166`) <- **this event**

## Flags set by this event

`house_alliance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# House Feuds

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.175`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.175](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.175)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** House Feuds (text key `STH_klingon_mechanics.175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have seen relations grow cold, to the point that the alliance between the Houses has been dissolved.

While no one single incident can be identified as root cause, a perceived insult directed at a \[From.GetName\] pilot by the \[FromFrom.GetName\]'s gin'tak seems to have been the catalyst.

## Description variant 2 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have seen relations grow cold, to the point that the alliance between the Houses has been dissolved.

While no one single incident can be identified as root cause, a perceived insult directed at a \[From.GetName\] pilot by the \[FromFrom.GetName\]'s gin'tak seems to have been the catalyst.

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists
- Has valid civic: **Great Houses**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.175.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Remove Relation Flag:**
      - Who: Root.Fromfrom
      - Flag: HouseAlliance
  - **The source:**
    - **Remove Opinion Modifier:**
      - Who: Root.Fromfrom
      - Modifier: Allied Houses
  - **The source:**
    - **If the following is true:**
      - **None of the following:**
        - **For any relation where:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
    - **Then do:**
      - Remove country flag *"house_alliance"*
  - **The source's source:**
    - **Remove Relation Flag:**
      - Who: Root.From
      - Flag: HouseAlliance
  - **The source's source:**
    - **Remove Opinion Modifier:**
      - Who: Root.From
      - Modifier: Allied Houses
  - **The source's source:**
    - **If the following is true:**
      - **None of the following:**
        - **For any relation where:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
    - **Then do:**
      - Remove country flag *"house_alliance"*

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.174`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.174.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.174`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.174.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.174`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.174.md)
- depth 1: [House Feuds](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.175.md) (`STH_klingon_mechanics_new.175`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_klingon_mechanics_new.185

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.185`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.185)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Country flag *"klingon_empire"* is set
- **Not:** Country flag *"sth_klingon_house_war_humiliation_recent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_klingon_house_war_humiliation_recent"* (180 days)
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Any one of:**
      - Country flag *"great_house_refused_muster"* is set
      - Is Disloyal Great House Country: **yes**
      - Set variable *"houseWarContribution"* = \[object Object\]
  - Sth Klingon House War Humiliation Effect: **yes**
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_answered_muster"* is set
  - Set variable *"houseDisloyalty"* = -25

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_subject = {
    limit = {
        is_great_house_country = yes
        OR = {
            has_country_flag = great_house_refused_muster
            is_disloyal_great_house_country = yes
            check_variable = {
                which = houseWarContribution
                value <= 0
            }
        }
    }
    sth_klingon_house_war_humiliation_effect = yes
}
```

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.184`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.184.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.184`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.184.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.184`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.184.md)
- depth 1: [`STH_klingon_mechanics_new.185`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md) <- **this event**

## Flags set by this event

`sth_klingon_house_war_humiliation_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

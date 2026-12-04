# STH_klingon_mechanics_new.183

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.183`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.183](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.183)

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
- **Not:** Country flag *"sth_klingon_house_war_glory_recent"* is set
- **For any subject where:**
  - Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_klingon_house_war_glory_recent"* (180 days)
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Any one of:**
      - Country flag *"great_house_answered_muster"* is set
      - Is Loyal Great House Country: **yes**
      - Set variable *"houseWarContribution"* = \[object Object\]
  - Sth Klingon House War Glory Effect: **yes**
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"great_house_refused_muster"* is set OR Is Disloyal Great House Country:
  - Set variable *"houseDisloyalty"* = 50

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_subject = {
    limit = {
        is_great_house_country = yes
        OR = {
            has_country_flag = great_house_answered_muster
            is_loyal_great_house_country = yes
            check_variable = {
                which = houseWarContribution
                value > 0
            }
        }
    }
    sth_klingon_house_war_glory_effect = yes
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_won`

## Flags set by this event

`sth_klingon_house_war_glory_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

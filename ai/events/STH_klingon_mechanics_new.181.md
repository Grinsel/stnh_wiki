# STH_klingon_mechanics_new.181

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.181`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.181](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.181)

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
- **Not:** Country flag *"sth_klingon_house_rivalry_recent"* is set
- **Count Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - Count: at least 2
- **For any subject where:**
  - Is Great House Country: **yes**
  - **Not:** Country flag *"klingon_forced_peace"* is set
  - **Any one of:**
    - Is Disloyal Great House Country: **yes**
    - Set variable *"houseDisloyalty"* = \[object Object\]
    - Country flag *"sth_klingon_house_rivalry"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
any_subject = {
    is_great_house_country = yes
    NOT = {
        has_country_flag = klingon_forced_peace
    }
    OR = {
        is_disloyal_great_house_country = yes
        check_variable = {
            which = houseDisloyalty
            value >= 150
        }
        has_country_flag = sth_klingon_house_rivalry
    }
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_klingon_house_rivalry_recent"* (1800 days)
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"klingon_forced_peace"* is set
    - **Any one of:**
      - Is Disloyal Great House Country: **yes**
      - Set variable *"houseDisloyalty"* = \[object Object\]
      - Country flag *"sth_klingon_house_rivalry"* is set
  - Remember this as target *"houseRivalrySource"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Is the same as Target "houseRivalrySource"
    - **Not:** Country flag *"klingon_forced_peace"* is set
  - Remember this as target *"houseRivalryTarget"*
- **If the following is true:**
  - Target "houseRivalrySource" exists
  - Target "houseRivalryTarget" exists
- **Then do:**
  - **Target "houseRivalrySource":**
    - **Set Relation Flag:**
      - Who: Event Target:HouseRivalryTarget
      - Flag: HouseRivalry
    - Apply opinion modifier *"opinion_house_feud"* towards Target "houseRivalryTarget"
    - Sth Klingon House Mark Rivalry Effect: **yes**
  - **Target "houseRivalryTarget":**
    - **Set Relation Flag:**
      - Who: Event Target:HouseRivalrySource
      - Flag: HouseRivalry
    - Apply opinion modifier *"opinion_house_feud"* towards Target "houseRivalrySource"
    - Sth Klingon House Mark Rivalry Effect: **yes**
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_klingon_mechanics_new.182](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.182.md)
  - **Otherwise:**
    - **Randomly choose one of:**
      - **60:**
        - **Target "houseRivalrySource":**
          - Set country flag *"klingon_forced_peace"* (720 days)
        - **Target "houseRivalryTarget":**
          - Set country flag *"klingon_forced_peace"* (720 days)
      - **40:**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_subject = {
    limit = {
        is_great_house_country = yes
        NOT = {
            has_country_flag = klingon_forced_peace
        }
        OR = {
            is_disloyal_great_house_country = yes
            check_variable = {
                which = houseDisloyalty
                value >= 150
            }
            has_country_flag = sth_klingon_house_rivalry
        }
    }
    save_event_target_as = houseRivalrySource
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Rival Claims Before the Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.182.md) (`STH_klingon_mechanics_new.182`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.181`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.181.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.181`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.181.md) <- **this event**
- depth 1: [Rival Claims Before the Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.182.md) (`STH_klingon_mechanics_new.182`)

## Flags set by this event

`klingon_forced_peace`, `sth_klingon_house_rivalry_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

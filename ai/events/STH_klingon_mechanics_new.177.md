# State of the Great Houses

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.177`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.177](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.177)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** State of the Great Houses (text key `STH_klingon_mechanics_new.177.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

The High Council has convened to judge the temper of the Great Houses. Some Houses stand proudly beside the Chancellor, eager to turn their warriors toward the Empire's enemies. Others whisper in corridors, weigh old grudges, or watch for weakness behind ritual smiles.

A wise Chancellor does not merely suppress ambition. A wise Chancellor gives it a direction.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Is player-controlled
- **Not:** Country flag *"sth_klingon_house_council_recent"* is set
- **For any subject where:**
  - Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_klingon_house_council_recent"* (3600 days)
- Sth Klingon Refresh All House Identities Effect: **yes**

## Options (3)

1. Honour loyal service to the Empire.
2. Demand unity before the enemies of Qo'noS.
3. Let ambition sharpen the Empire.

## Option 1 of 3: Honour loyal service to the Empire.

Button text key: `STH_klingon_mechanics_new.177.a`

**Tooltip:** *Honourable and stable Great Houses gain loyalty and a temporary Council honour bonus.* (key `STH_klingon_mechanics_new.177.a.tooltip`)

### Effects

- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"striped_house_honour"* is set
    - **Not:** Country flag *"house_defeated"* is set
  - Apply modifier **"Honoured by the High Council"** for 1800 days
  - Sth Klingon House Grant Imperial Favour Effect: **yes**
  - Set variable *"houseDisloyalty"* = -35

## Option 2 of 3: Demand unity before the enemies of Qo'noS.

Button text key: `STH_klingon_mechanics_new.177.b`

**Tooltip:** *All Great Houses receive a temporary mobilisation bonus. Houses currently in a feud are pressured into a short forced peace, but lose some loyalty.* (key `STH_klingon_mechanics_new.177.b.tooltip`)

### Effects

- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
  - Apply modifier **"High Council Mobilisation"** for 1080 days
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"has_house_feud"* is set
  - Set country flag *"klingon_forced_peace"* (720 days)
  - Set variable *"houseDisloyalty"* = -25

### Flags set

`klingon_forced_peace`

## Option 3 of 3: Let ambition sharpen the Empire.

Button text key: `STH_klingon_mechanics_new.177.c`

**Tooltip:** *Victorious Houses gain greater loyalty and honour, while dangerously disloyal Houses become slightly more ambitious.* (key `STH_klingon_mechanics_new.177.c.tooltip`)

### Effects

- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Country flag *"recent_glory"* is set
  - Apply modifier **"Honoured by the High Council"** for 1800 days
  - Sth Klingon House Grant Imperial Favour Effect: **yes**
  - Set variable *"houseDisloyalty"* = -50
- **Every Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - Set variable *"houseDisloyalty"* = \[object Object\]
  - Set variable *"houseDisloyalty"* = 25

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
every_subject = {
    limit = {
        is_great_house_country = yes
        check_variable = {
            which = houseDisloyalty
            value >= 200
        }
    }
    change_variable = {
        which = houseDisloyalty
        value = 25
    }
}
```

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.176`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.176.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.176`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.176.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.176`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.176.md)
- depth 1: [State of the Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.177.md) (`STH_klingon_mechanics_new.177`) <- **this event**

## Flags set by this event

`klingon_forced_peace`, `sth_klingon_house_council_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

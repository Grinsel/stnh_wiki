# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.93`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.93](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.93)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.93.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Accession to the \[Root.GetName\] is a long and detailed process, and while basic principles were agreed early with the \[From.GetName\], the minutiae of the Federation's legal framework, trade regulations and contributions to Starfleet still require substantial investments in time and material from the Federation government in order to progress.

\[From.GetRulerTitle\] \[From.GetRulerName\] of \[From.Capital.GetName\] is attending the Council session and has called for further investment from \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration to ensure the accession process continues smoothly.

The diplomatic service has compiled a list of options available within our resource constraints to fund the process, which political analysts believe to be approximately \[From.accession_progress\]% complete.

## Description variant 2 of 2

Accession to the \[Root.GetName\] is a long and detailed process, and while basic principles were agreed early with the \[From.GetName\], the minutiae of the Union's legal framework, trade regulations and contributions to the Interstellar Guard still require substantial investments in time and material from the Union government in order to progress.

\[From.GetRulerTitle\] \[From.GetRulerName\] of \[From.Capital.GetName\] is attending the Council session and has called for further investment from \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration to ensure the accession process continues smoothly.

The diplomatic service has compiled a list of options available within our resource constraints to fund the process, which political analysts believe to be approximately \[From.accession_progress\]% complete.

## Options (5)

1. Welcome the \[From.GetSpeciesName\] people into the \[Root.GetName\].
2. Low-intensity negotiations.
3. Medium-intensity negotiations.
4. High-intensity negotiations.
5. Back.

## Option 1 of 5: Welcome the \[From.GetSpeciesName\] people into the \[Root.GetName\].

Button text key: `theFederation.93.a`

### Requires

The option can only be picked if:

- The source exists
- **The source:**
  - Set variable *"accession_progress"* = \[object Object\]
- **The source:**
  - Is at peace
- Is at peace

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    check_variable = {
        which = accession_progress
        value > 99
    }
}
```

### Shows if

The option is only shown if:

- Country flag *"interstellar_union"* is set
- The source exists
- **The source:**
  - Set variable *"accession_progress"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    check_variable = {
        which = accession_progress
        value > 99
    }
}
```

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.94](https://www.stnewhorizons.org/ai/events/theFederation.94.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.94.md) (`theFederation.94`)

## Option 2 of 5: Low-intensity negotiations.

Button text key: `theFederation.93.b`

### Requires

The option can only be picked if:

- The source exists
- **The source:**
  - Set variable *"accession_progress"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    check_variable = {
        which = accession_progress
        value < 100
    }
}
```

### Shows if

The option is only shown if:

- Country flag *"interstellar_union"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Federation Accession Progress From Root: **yes**

## Option 3 of 5: Medium-intensity negotiations.

Button text key: `theFederation.93.c`

### Requires

The option can only be picked if:

- The source exists
- **The source:**
  - Set variable *"accession_progress"* = \[object Object\]
- **Any one of:**
  - **All of:**
    - **None of these:**
      - Has Active Tradition: Cultural Exchange
    - **Has Country Resource:**
      - Type: Energy Credits
      - Amount: more than 199
    - **Has Country Resource:**
      - Type: Minerals
      - Amount: more than 199
    - **Has Country Resource:**
      - Type: Influence
      - Amount: more than 99
  - **All of:**
    - Has Active Tradition: Cultural Exchange
    - **Has Country Resource:**
      - Type: Energy Credits
      - Amount: more than 149
    - **Has Country Resource:**
      - Type: Minerals
      - Amount: more than 149
    - **Has Country Resource:**
      - Type: Influence
      - Amount: more than 74

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    check_variable = {
        which = accession_progress
        value < 100
    }
}
```

### Shows if

The option is only shown if:

- Country flag *"interstellar_union"* is set

### Effects

- **If the following is true:**
  - Has Active Tradition: Cultural Exchange
- **Then do:**
  - Gain Energy Credits -150, Minerals -150, Influence -75
- **Otherwise:**
  - Gain Energy Credits -200, Minerals -200, Influence -100
- ***Behind the scenes:***
  - **The source:**
    - Federation Accession Progress From Root: **yes**
    - Federation Accession Progress From Root: **yes**

## Option 4 of 5: High-intensity negotiations.

Button text key: `theFederation.93.d`

### Requires

The option can only be picked if:

- The source exists
- **The source:**
  - Set variable *"accession_progress"* = \[object Object\]
- **Any one of:**
  - **All of:**
    - **None of these:**
      - Has Active Tradition: Cultural Exchange
    - **Has Country Resource:**
      - Type: Energy Credits
      - Amount: more than 399
    - **Has Country Resource:**
      - Type: Minerals
      - Amount: more than 399
    - **Has Country Resource:**
      - Type: Influence
      - Amount: more than 199
  - **All of:**
    - Has Active Tradition: Cultural Exchange
    - **Has Country Resource:**
      - Type: Energy Credits
      - Amount: more than 299
    - **Has Country Resource:**
      - Type: Minerals
      - Amount: more than 299
    - **Has Country Resource:**
      - Type: Influence
      - Amount: more than 149

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
from = {
    check_variable = {
        which = accession_progress
        value < 100
    }
}
```

### Shows if

The option is only shown if:

- Country flag *"interstellar_union"* is set

### Effects

- **If the following is true:**
  - Has Active Tradition: Cultural Exchange
- **Then do:**
  - Gain Energy Credits -300, Minerals -300, Influence -150
- **Otherwise:**
  - Gain Energy Credits -400, Minerals -400, Influence -200
- ***Behind the scenes:***
  - **The source:**
    - Federation Accession Progress From Root: **yes**
    - Federation Accession Progress From Root: **yes**
    - Federation Accession Progress From Root: **yes**

## Option 5 of 5: Back.

Button text key: `theFederation.93.e`

### Shows if

The option is only shown if:

- Is Earth Or Ufp Story Empire: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 3 "Begin accession talks with potential member worlds."

## Triggers (2)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.94.md) (`theFederation.94`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.93.md) (`theFederation.93`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

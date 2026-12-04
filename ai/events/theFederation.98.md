# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.98`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.98](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.98)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.98.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Council Members are broadly supportive of improving relations with the \[From.GetName\], and the initial response from \[From.GetRulerTitle\] \[From.GetRulerName\] on \[From.Capital.GetName\] is positive.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a range of options for the level of time and resources to be expended through the programme.

## Options (4)

1. Low-intensity diplomacy.
2. Medium-intensity diplomacy.
3. High-intensity diplomacy.
4. Back.

## Option 1 of 4: Low-intensity diplomacy.

Button text key: `theFederation.98.a`

**Tooltip:** *The \[From.GetName\] receives limited diplomatic overtures and concessions which improves relations between the two empires by +25 for a time.* (key `theFederation.98.a.tooltip`)

### Requires

The option can only be picked if:

- The source exists

### Shows if

The option is only shown if:

- The source exists

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.142](https://www.stnewhorizons.org/ai/events/theFederation.142.md) after 7 days

### Triggers events

- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.142.md) (`theFederation.142`)

## Option 2 of 4: Medium-intensity diplomacy.

Button text key: `theFederation.98.b`

**Tooltip:** *At the cost of -150, the \[From.GetName\] receives moderate diplomatic overtures and concessions which improves relations between the two empires by +50 for a time. It also increase their influence by +90.* (key `theFederation.98.b.tooltip`)

### Requires

The option can only be picked if:

- The source exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 149

### Shows if

The option is only shown if:

- The source exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 149

### Effects

- ***Behind the scenes:***
  - Large Fixed Influence Cost: **yes**
  - **The source:**
    - Trigger event [theFederation.143](https://www.stnewhorizons.org/ai/events/theFederation.143.md) after 7 days

### Triggers events

- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.143.md) (`theFederation.143`)

## Option 3 of 4: High-intensity diplomacy.

Button text key: `theFederation.98.c`

**Tooltip:** *At the cost of -300, the \[From.GetName\] receives large diplomatic overtures and concessions which improves relations between the two empires by +75 for a time. It also increase their influence by +200.* (key `theFederation.98.c.tooltip`)

### Requires

The option can only be picked if:

- The source exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 299

### Shows if

The option is only shown if:

- The source exists
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 299

### Effects

- ***Behind the scenes:***
  - Huge Fixed Influence Cost: **yes**
  - **The source:**
    - Trigger event [theFederation.144](https://www.stnewhorizons.org/ai/events/theFederation.144.md) after 7 days

### Triggers events

- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.144.md) (`theFederation.144`)

## Option 4 of 4: Back.

Button text key: `theFederation.98.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.95](https://www.stnewhorizons.org/ai/events/theFederation.95.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - via option 1 "Improve relations with \[diplomacy1.GetName\].", option 2 "Improve relations with \[diplomacy2.GetName\].", option 3 "Improve relations with \[diplomacy3.GetName\].", option 4 "Improve relations with \[diplomacy4.GetName\]."

## Triggers (4)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - from option 4
- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.142.md) (`theFederation.142`) - from option 1
- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.143.md) (`theFederation.143`) - from option 2
- [\[From.GetName\] Diplomacy](https://www.stnewhorizons.org/ai/events/theFederation.144.md) (`theFederation.144`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.97`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.97](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.97)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.97.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] - \[FromFrom.GetName\] war has drawn the particular attention of a number of Council Members, with the Starfleet dossier detailing the origins of the conflict, the casualties so far, and the predicted outcome.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a number of options.

## Description variant 2 of 2

The \[From.GetName\] - \[FromFrom.GetName\] war has drawn the particular attention of a number of Council Members, with the Interstellar Guard dossier detailing the origins of the conflict, the casualties so far, and the predicted outcome.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a number of options.

## Options (4)

1. Condemn the \[From.GetName\].
2. Condemn the \[FromFrom.GetName\].
3. Condemn both the \[From.GetName\] and the \[FromFrom.GetName\].
4. Back.

## Option 1 of 4: Condemn the \[From.GetName\].

Button text key: `theFederation.97.a`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 25

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.140](https://www.stnewhorizons.org/ai/events/theFederation.140.md) after 7 days
  - **The source's source:**
    - Trigger event [theFederation.141](https://www.stnewhorizons.org/ai/events/theFederation.141.md) after 7 days

### Triggers events

- [\[From.GetName\] Condemnation](https://www.stnewhorizons.org/ai/events/theFederation.140.md) (`theFederation.140`)
- [\[From.GetName\] Support](https://www.stnewhorizons.org/ai/events/theFederation.141.md) (`theFederation.141`)

## Option 2 of 4: Condemn the \[FromFrom.GetName\].

Button text key: `theFederation.97.b`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 25

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.141](https://www.stnewhorizons.org/ai/events/theFederation.141.md) after 7 days
  - **The source's source:**
    - Trigger event [theFederation.140](https://www.stnewhorizons.org/ai/events/theFederation.140.md) after 7 days

### Triggers events

- [\[From.GetName\] Condemnation](https://www.stnewhorizons.org/ai/events/theFederation.140.md) (`theFederation.140`)
- [\[From.GetName\] Support](https://www.stnewhorizons.org/ai/events/theFederation.141.md) (`theFederation.141`)

## Option 3 of 4: Condemn both the \[From.GetName\] and the \[FromFrom.GetName\].

Button text key: `theFederation.97.c`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 50

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- Medium Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.140](https://www.stnewhorizons.org/ai/events/theFederation.140.md) after 7 days
  - **The source's source:**
    - Trigger event [theFederation.140](https://www.stnewhorizons.org/ai/events/theFederation.140.md) after 7 days

### Triggers events

- [\[From.GetName\] Condemnation](https://www.stnewhorizons.org/ai/events/theFederation.140.md) (`theFederation.140`)

## Option 4 of 4: Back.

Button text key: `theFederation.97.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.96](https://www.stnewhorizons.org/ai/events/theFederation.96.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - via option 1 "Investigate the \[war1a.GetName\] - \[war1b.GetName\] war.", option 2 "Investigate the \[war2a.GetName\] - \[war2b.GetName\] war.", option 3 "Investigate the \[war3a.GetName\] - \[war3b.GetName\] war.", option 4 "Investigate the \[war4a.GetName\] - \[war4b.GetName\] war."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - from option 4
- [\[From.GetName\] Condemnation](https://www.stnewhorizons.org/ai/events/theFederation.140.md) (`theFederation.140`) - from option 1, option 2, option 3
- [\[From.GetName\] Support](https://www.stnewhorizons.org/ai/events/theFederation.141.md) (`theFederation.141`) - from option 1, option 2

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

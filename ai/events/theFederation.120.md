# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.120`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.120](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

While the Federation seeks peaceful coexistence and strives to that goal, it is also dedicated to the promotion of peace among all states in the galaxy.

By offering the use of the Federation Diplomatic Corps as a trusted third party, we may be able to help resolve long standing disputes between our neighbours.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a dossier of friendly states that have active disputes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Relation:**
  - **Where:**
    - **For any neighboring country where:**
      - Is the same as ROOT
    - Is a normal country
    - Is not an Assimilator
    - Has communications with ROOT
    - **None of these:**
      - Is the same as ROOT
      - Is at war with ROOT
    - **Opinion:**
      - Who: ROOT
      - Value: more than 20
    - **For any country where:**
      - Is a normal country
      - **None of these:**
        - Is the same as ROOT
        - Is the same as PREV
      - **None of the following:**
        - **Opinion:**
          - Who: Previous
          - Value: more than -20
      - Has communications with ROOT
      - Has communications with PREV
  - Remember this as target *"mediate1"*
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Has communications with ROOT
    - **None of these:**
      - Is the same as ROOT
      - Target "mediate1" exists AND Is the same as Target "mediate1"
      - Is at war with ROOT
    - **Opinion:**
      - Who: ROOT
      - Value: more than 20
    - **For any country where:**
      - Is a normal country
      - **None of these:**
        - Is the same as ROOT
        - Is the same as PREV
      - **None of the following:**
        - **Opinion:**
          - Who: Previous
          - Value: more than -20
      - Has communications with ROOT
      - Has communications with PREV
  - Remember this as target *"mediate2"*
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Has communications with ROOT
    - **None of these:**
      - Is the same as ROOT
      - Target "mediate1" exists AND Is the same as Target "mediate1"
      - Target "mediate2" exists AND Is the same as Target "mediate2"
      - Is at war with ROOT
    - **Opinion:**
      - Who: ROOT
      - Value: more than 20
    - **For any country where:**
      - Is a normal country
      - **None of these:**
        - Is the same as ROOT
        - Is the same as PREV
      - **None of the following:**
        - **Opinion:**
          - Who: Previous
          - Value: more than -20
      - Has communications with ROOT
      - Has communications with PREV
  - Remember this as target *"mediate3"*
- **Random Relation:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Has communications with ROOT
    - **None of these:**
      - Is the same as ROOT
      - Target "mediate1" exists AND Is the same as Target "mediate1"
      - Target "mediate2" exists AND Is the same as Target "mediate2"
      - Target "mediate3" exists AND Is the same as Target "mediate3"
      - Is at war with ROOT
    - **Opinion:**
      - Who: ROOT
      - Value: more than 20
    - **For any country where:**
      - Is a normal country
      - **None of these:**
        - Is the same as ROOT
        - Is the same as PREV
      - **None of the following:**
        - **Opinion:**
          - Who: Previous
          - Value: more than -20
      - Has communications with ROOT
      - Has communications with PREV
  - Remember this as target *"mediate4"*

## Options (6)

1. \[mediate1.GetName\]
2. \[mediate2.GetName\]
3. \[mediate3.GetName\]
4. \[mediate4.GetName\]
5. Request a new dossier.
6. Back.

## Option 1 of 6: \[mediate1.GetName\]

Button text key: `theFederation.120.a`

### Requires

The option can only be picked if:

- Target "mediate1" exists

### Shows if

The option is only shown if:

- Target "mediate1" exists

### Effects

- Trigger event [theFederation.121](https://www.stnewhorizons.org/ai/events/theFederation.121.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)

## Option 2 of 6: \[mediate2.GetName\]

Button text key: `theFederation.120.b`

### Requires

The option can only be picked if:

- Target "mediate2" exists

### Shows if

The option is only shown if:

- Target "mediate2" exists

### Effects

- Trigger event [theFederation.121](https://www.stnewhorizons.org/ai/events/theFederation.121.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)

## Option 3 of 6: \[mediate3.GetName\]

Button text key: `theFederation.120.c`

### Requires

The option can only be picked if:

- Target "mediate3" exists

### Shows if

The option is only shown if:

- Target "mediate3" exists

### Effects

- Trigger event [theFederation.121](https://www.stnewhorizons.org/ai/events/theFederation.121.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)

## Option 4 of 6: \[mediate4.GetName\]

Button text key: `theFederation.120.d`

### Requires

The option can only be picked if:

- Target "mediate4" exists

### Shows if

The option is only shown if:

- Target "mediate4" exists

### Effects

- Trigger event [theFederation.121](https://www.stnewhorizons.org/ai/events/theFederation.121.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)

## Option 5 of 6: Request a new dossier.

Button text key: `theFederation.120.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.120](https://www.stnewhorizons.org/ai/events/theFederation.120.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)

## Option 6 of 6: Back.

Button text key: `theFederation.120.f`

### Shows if

The option is only shown if:

- Is Earth Or Ufp Story Empire: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (3)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 5 "Offer to mediate a dispute."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - via option 5 "Request a new dossier."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`) - via option 6 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`) - from option 1, option 2, option 3, option 4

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

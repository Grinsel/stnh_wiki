# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.121`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.121](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] have a number of ongoing disputes with their neighbours, and while the Diplomatic Corps would ideally facilitate all mediations it must focus on one at a time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - Is not an Assimilator
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope -> The source
        - Is the same as The root scope
        - Is at war with The root scope -> The source
      - **None of the following:**
        - **Opinion:**
          - Who: Root.From
          - Value: more than -20
    - Remember this as target *"mediated1"*
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - Is not an Assimilator
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope -> The source
        - Is the same as The root scope
        - Is at war with The root scope -> The source
        - Is the same as Target "mediated1"
      - **None of the following:**
        - **Opinion:**
          - Who: Root.From
          - Value: more than -20
    - Remember this as target *"mediated2"*
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - Is not an Assimilator
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope -> The source
        - Is the same as The root scope
        - Is at war with The root scope -> The source
        - Is the same as Target "mediated1"
        - Is the same as Target "mediated2"
      - **None of the following:**
        - **Opinion:**
          - Who: Root.From
          - Value: more than -20
    - Remember this as target *"mediated3"*
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - Is not an Assimilator
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope -> The source
        - Is the same as The root scope
        - Is at war with The root scope -> The source
        - Is the same as Target "mediated1"
        - Is the same as Target "mediated2"
        - Is the same as Target "mediated3"
      - **None of the following:**
        - **Opinion:**
          - Who: Root.From
          - Value: more than -20
    - Remember this as target *"mediated4"*

## Options (6)

1. \[mediated1.GetName\]
2. \[mediated2.GetName\]
3. \[mediated3.GetName\]
4. \[mediated4.GetName\]
5. Request a new dossier.
6. Back.

## Option 1 of 6: \[mediated1.GetName\]

Button text key: `theFederation.121.a`

### Requires

The option can only be picked if:

- Target "mediated1" exists

### Shows if

The option is only shown if:

- Target "mediated1" exists

### Effects

- Trigger event [theFederation.122](https://www.stnewhorizons.org/ai/events/theFederation.122.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)

## Option 2 of 6: \[mediated2.GetName\]

Button text key: `theFederation.121.b`

### Requires

The option can only be picked if:

- Target "mediated2" exists

### Shows if

The option is only shown if:

- Target "mediated2" exists

### Effects

- Trigger event [theFederation.122](https://www.stnewhorizons.org/ai/events/theFederation.122.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)

## Option 3 of 6: \[mediated3.GetName\]

Button text key: `theFederation.121.c`

### Requires

The option can only be picked if:

- Target "mediated3" exists

### Shows if

The option is only shown if:

- Target "mediated3" exists

### Effects

- Trigger event [theFederation.122](https://www.stnewhorizons.org/ai/events/theFederation.122.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)

## Option 4 of 6: \[mediated4.GetName\]

Button text key: `theFederation.121.d`

### Requires

The option can only be picked if:

- Target "mediated4" exists

### Shows if

The option is only shown if:

- Target "mediated4" exists

### Effects

- Trigger event [theFederation.122](https://www.stnewhorizons.org/ai/events/theFederation.122.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)

## Option 5 of 6: Request a new dossier.

Button text key: `theFederation.121.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.121](https://www.stnewhorizons.org/ai/events/theFederation.121.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)

## Option 6 of 6: Back.

Button text key: `theFederation.121.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.120](https://www.stnewhorizons.org/ai/events/theFederation.120.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)

## Triggered By (3)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - via option 1 "\[mediate1.GetName\]", option 2 "\[mediate2.GetName\]", option 3 "\[mediate3.GetName\]", option 4 "\[mediate4.GetName\]"
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`) - via option 5 "Request a new dossier."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`) - via option 2 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`) - from option 1, option 2, option 3, option 4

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

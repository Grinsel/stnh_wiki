# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.150`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.150](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

While the \[Root.GetName\] believes in peaceful cooperation among all species in the galaxy, there are times when hostilities may only be avoided with the aid of separation.

By creating a Neutral Zone, tensions can be reduced allowing for diplomatic efforts to begin.

The diplomatic service has compiled a list of candidate Neutral Zones for consideration.

Note: Systems along the border of both the \[Root.GetName\] and the selected government will be temporarily ceded to establish the Neutral Zone.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Num Starbases: more than 8
    - **None of the following:**
      - **Opinion:**
        - Who: Root
        - Value: more than -50
    - **Not:** Is at war with The root scope
    - **Any one of:**
      - Is independent
      - **All of:**
        - Is a subject/vassal
        - **None of the following:**
          - **The overlord:**
            - Is the same as The root scope
    - Is not an Assimilator
  - Remember this as target *"borderCountry1"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Num Starbases: more than 8
    - **None of the following:**
      - **Opinion:**
        - Who: Root
        - Value: more than -50
    - **Not:** Is at war with The root scope
    - **Any one of:**
      - Is independent
      - **All of:**
        - Is a subject/vassal
        - **None of the following:**
          - **The overlord:**
            - Is the same as The root scope
    - Is not an Assimilator
    - **None of these:**
      - Is the same as Target "borderCountry1"
  - Remember this as target *"borderCountry2"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Num Starbases: more than 8
    - **None of the following:**
      - **Opinion:**
        - Who: Root
        - Value: more than -50
    - **Not:** Is at war with The root scope
    - **Any one of:**
      - Is independent
      - **All of:**
        - Is a subject/vassal
        - **None of the following:**
          - **The overlord:**
            - Is the same as The root scope
    - Is not an Assimilator
    - **None of these:**
      - Is the same as Target "borderCountry1"
      - Is the same as Target "borderCountry2"
  - Remember this as target *"borderCountry3"*

## Options (5)

1. Create Neutral Zone along \[borderCountry1.GetSpeciesName\] border.
2. Create Neutral Zone along \[borderCountry2.GetSpeciesName\] border.
3. Create Neutral Zone along \[borderCountry3.GetSpeciesName\] border.
4. Request a revised list.
5. Back.

## Option 1 of 5: Create Neutral Zone along \[borderCountry1.GetSpeciesName\] border.

Button text key: `theFederation.150.a`

### Requires

The option can only be picked if:

- Target "borderCountry1" exists

### Shows if

The option is only shown if:

- Target "borderCountry1" exists

### Effects

- Trigger event [theFederation.151](https://www.stnewhorizons.org/ai/events/theFederation.151.md)
- **Set Truce:**
  - **Target:** event_target:borderCountry1
  - Type: War

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)

## Option 2 of 5: Create Neutral Zone along \[borderCountry2.GetSpeciesName\] border.

Button text key: `theFederation.150.b`

### Requires

The option can only be picked if:

- Target "borderCountry2" exists

### Shows if

The option is only shown if:

- Target "borderCountry2" exists

### Effects

- Trigger event [theFederation.151](https://www.stnewhorizons.org/ai/events/theFederation.151.md)
- **Set Truce:**
  - **Target:** event_target:borderCountry2
  - Type: War

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)

## Option 3 of 5: Create Neutral Zone along \[borderCountry3.GetSpeciesName\] border.

Button text key: `theFederation.150.c`

### Requires

The option can only be picked if:

- Target "borderCountry3" exists

### Shows if

The option is only shown if:

- Target "borderCountry3" exists

### Effects

- Trigger event [theFederation.151](https://www.stnewhorizons.org/ai/events/theFederation.151.md)
- **Set Truce:**
  - **Target:** event_target:borderCountry3
  - Type: War

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)

## Option 4 of 5: Request a revised list.

Button text key: `theFederation.150.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.150](https://www.stnewhorizons.org/ai/events/theFederation.150.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)

## Option 5 of 5: Back.

Button text key: `theFederation.150.f`

### Shows if

The option is only shown if:

- Is Earth Or Ufp Story Empire: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (4)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 8 "Establish a Neutral Zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 7 "Establish a Neutral Zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - via option 4 "Request a revised list."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`) - via option 7 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - from option 4
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

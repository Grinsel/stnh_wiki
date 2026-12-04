# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.5`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.5](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The delegates have all assembled in the grand chamber on \[Root.Capital.GetName\]. Billions of people from each of the coalition homeworlds watch from their homes or on enormous public displays.

Federation day!

\[Root.GetRulerTitle\] \[Root.GetRulerName\] steps forward, allied counterparts in tow. Dozens of lights from the audience flash and the roar of the crowd subsides until the entire hall is blanketed in silence. The leaders gather around a large book on the central podium and in turn mark their names.

'Today is a historic day.', \[Root.GetRulerTitle\] \[Root.GetRulerName\] says to the gathered masses.

'Today is the day our many species are joined together in peace, and in the spirit of exploration and progress. Today marks the birth of a federation; THE United Federation of Planets!'

And with that the applause thundered.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"unitedEarth"*

## Options (1)

1. The birth of a federation.

## Option 1 of 1: The birth of a federation.

Button text key: `theFederation.5.a`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation4.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null
- Set country flag *"united_federation_of_planets"*
- Set country flag *"sth_has_unique_ship_techs"*
- Remove Botf Realistic Expansion From Formed Ufp Effect: **yes**
- Rename to **"United Federation of Planets"**
- Force Remove Civic: Drive for Self Improvement
- Force Add Civic: Prime Directive
- Set country flag *"major_faction"*
- Remove country flag *"significant_power"*
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Apply modifier **"AI Bonuses"** for -1 days
- ***Behind the scenes:***
  - Trigger event [theFederation.6](https://www.stnewhorizons.org/ai/events/theFederation.6.md) after 3 days
  - Trigger event [theFederation.14](https://www.stnewhorizons.org/ai/events/theFederation.14.md) after 2 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Remember this globally as target *"united_federation_of_planets"*
  - **If the following is true:**
    - **Not:** Country flag *"verteron_array_available"* is set
    - **For any owned planet where:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
  - **Then do:**
    - Trigger event [STH_united_earth_story.220](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) after 30 days

### Triggers events

- [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.6.md) (`theFederation.6`)
- [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)

### Flags set

`major_faction`, `sth_has_unique_ship_techs`, `united_federation_of_planets`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"wants_federation"* is set
      - Is AI-controlled
      - **Not:** Country flag *"federation_leader"* is set
    - Set country flag *"united_federation_of_planets_member"*
    - Federation Accession: **yes**
  - **For every country:**
    - **Where:**
      - Country flag *"wants_federation"* is set
      - Is player-controlled
      - **Not:** Country flag *"federation_leader"* is set
    - Set country flag *"united_federation_of_planets_member"*
    - Federation Accession Human: **yes**
    - Trigger event [theFederation.1003](https://www.stnewhorizons.org/ai/events/theFederation.1003.md)
  - **For every country:**
    - **Where:**
      - Country flag *"not_wants_federation"* is set
      - Is player-controlled
      - **Not:** Country flag *"federation_leader"* is set
    - Trigger event [theFederation.1005](https://www.stnewhorizons.org/ai/events/theFederation.1005.md)

## Triggered By (1)

Events that fire this event:

- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`) - from option 1
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.6.md) (`theFederation.6`) - from option 1
- [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md) - from option 1
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1003.md) (`theFederation.1003`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1005.md) (`theFederation.1005`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`) <- **this event**

## Flags set by this event

`major_faction`, `sth_has_unique_ship_techs`, `united_federation_of_planets`, `united_federation_of_planets_member`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

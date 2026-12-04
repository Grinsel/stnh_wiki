# The Interstellar Union

- **Type:** Event
- **ID:** `theFederation.1110`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1110](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The Interstellar Union (text key `theFederation.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics_isu.txt`

## Description

The delegates have all assembled in the grand hall of the imperial palace on \[Root.Capital.GetName\]. Billions of people from each of the coalition homeworlds watch from their homes or on enormous public displays.

Union day!

\[Root.GetRulerTitle\] \[Root.GetRulerName\] steps forward, allied counterparts in tow. Dozens of lights from the audience flash and the roar of the crowd subsides until the entire hall is blanketed in silence. The leaders gather around a large book on the central podium and in turn mark their names.

'Today is an historic day.', \[Root.GetRulerTitle\] \[Root.GetRulerName\] says to the gathered masses.

'Today is the day our many races are joined together in unity, in mutual defense and prosperity. Today marks the birth of a union; THE Interstellar Union!'

And with that the applause thundered.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"andoria"*

## Options (1)

1. A closer union.

## Option 1 of 1: A closer union.

Button text key: `theFederation.1110.a`

### Effects

- Set Empire Name: Interstellar Union
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: InterstellarUnion.Dds
  - **Background:**
    - Category: Backgrounds
    - File: Circle Wide.Dds
  - **Colors:**
    - customcolor875
    - customcolor1535
    - null
    - null
- **If the following is true:**
  - Has authority type **Democratic**
- **Then do:**
  - **Change government:**
    - Authority: Democratic
    - **Civics:**
      - Civic: Interstellar Guard
      - Civic: Meritocracy
- **Otherwise:**
  - **Change government:**
    - Authority: Oligarchic
    - **Civics:**
      - Civic: Interstellar Guard
      - Civic: Meritocracy
- Set country flag *"interstellar_union"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1106](https://www.stnewhorizons.org/ai/events/theFederation.1106.md) after 3 days

### Triggers events

- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1106.md) (`theFederation.1106`)

### Flags set

`interstellar_union`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"wants_isu"* is set
      - Is AI-controlled
      - **Not:** Country flag *"isu_leader"* is set
    - Set country flag *"interstellar_union_member"*
    - Federation Accession: **yes**
  - **For every country:**
    - **Where:**
      - Country flag *"wants_isu"* is set
      - Is player-controlled
      - **Not:** Country flag *"isu_leader"* is set
    - Set country flag *"interstellar_union_member"*
    - Federation Accession Human: **yes**
    - Trigger event [theFederation.1103](https://www.stnewhorizons.org/ai/events/theFederation.1103.md)
  - **For every country:**
    - **Where:**
      - Country flag *"not_wants_isu"* is set
      - Is player-controlled
      - **Not:** Country flag *"isu_leader"* is set
    - Trigger event [theFederation.1105](https://www.stnewhorizons.org/ai/events/theFederation.1105.md)

## Triggered By (1)

Events that fire this event:

- [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1103.md) (`theFederation.1103`) - from the event's own effects (not a specific option)
- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1105.md) (`theFederation.1105`) - from the event's own effects (not a specific option)
- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1106.md) (`theFederation.1106`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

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
- depth 15: [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md)
- depth 16: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`)
- depth 17: [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md)
- depth 18: [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1110.md) (`theFederation.1110`) <- **this event**

## Flags set by this event

`interstellar_union`, `interstellar_union_member`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

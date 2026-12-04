# The Neutral Zone

- **Type:** Event
- **ID:** `STH_war_story.101`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.101](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** The Neutral Zone (text key `STH_war_story.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

With the conclusion of the war, generals on both sides of the conflict have recommended the creation of a Neutral Zone situated in the space between the Romulan Star Empire and the Federation.

This zone will create a neutral space between the two powers that act as a buffer that many hope will keep the peace, the only remaining decision is to decide how long the zone should remain established.

## Options (5)

1. 25 Years.
2. 50 Years.
3. 100 Years.
4. Indefinite.
5. Reject the proposal.

## Option 1 of 5: 25 Years.

Button text key: `STH_war_story.101.a`

### Effects

- Create Tng Neutral Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Neutral Zone**
  - **Then do:**
    - Set variable *"tngneutralZoneDurationYears"* = 25
  - Remember this as target *"tngNZTemp"*

## Option 2 of 5: 50 Years.

Button text key: `STH_war_story.101.b`

### Effects

- Create Tng Neutral Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Neutral Zone**
  - **Then do:**
    - Set variable *"tngneutralZoneDurationYears"* = 50
  - Remember this as target *"tngNZTemp"*

## Option 3 of 5: 100 Years.

Button text key: `STH_war_story.101.c`

### Effects

- Create Tng Neutral Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Neutral Zone**
  - **Then do:**
    - Set variable *"tngneutralZoneDurationYears"* = 100
  - Remember this as target *"tngNZTemp"*

## Option 4 of 5: Indefinite.

Button text key: `STH_war_story.101.d`

### Effects

- Create Tng Neutral Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Neutral Zone**
  - **Then do:**
    - Set variable *"tngneutralZoneDurationYears"* = 500
  - Remember this as target *"tngNZTemp"*

## Option 5 of 5: Reject the proposal.

Button text key: `STH_war_story.101.e`

## Triggered By (1)

Events that fire this event:

- [To Secure the Peace](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) (`STH_war_story.99`) - via option 1 "Propose a Neutral Zone."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`)
- depth 13: [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`)
- depth 14: [To Secure the Peace](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) (`STH_war_story.99`)
- depth 15: [The Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_war_story.101.md) (`STH_war_story.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

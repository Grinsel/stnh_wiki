# STH_united_earth_story.201

- **Type:** Event
- **ID:** `STH_united_earth_story.201`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.201](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"united_federation_of_planets"* is set
- Are Story Events Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Randomly choose one of:**
    - **97:**
    - **3:**
      - Create Terra Prime Country: **yes**
- **Otherwise, if:**
  - Country flag *"xindi_crisis_complete_win"* is set OR Sth Random Maps:
  - Country flag *"xindi_crisis_complete_win"* is set
  - **Not:** Country flag *"demons_crisis"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Has communications with The root scope
      - **Any one of:**
        - Country type is **Fail text**
        - Is Minor Country: **yes**
        - Country type is **Primitive** AND Country flag *"warpcapable_age"* is set
    - Remember this as target *"alienCountry"*
  - **The capital planet:**
    - **Random Owned Pop Group:**
      - **Where:**
        - Is the same species as Root -> Species
        - **Not:** Has **Xenophobe** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Xenophobe
        - +1 PERCENTAGE
  - **Randomly choose one of:**
    - **50:**
      - Set country flag *"demons_europe"*
    - **50:**
  - *Log: "STH_united_earth_story.201 Demons triggered"*
  - Trigger event [STH_united_earth_story.202](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md)
- **Otherwise, if:**
  - **Not:** Country flag *"xindi_crisis_complete_loss"* is set
- **Then do:**
  - *Log: "STH_united_earth_story.201 Demons wait"*
  - Trigger event [STH_united_earth_story.201](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.201.md) after 360 days

## Triggered By (2)

Events that fire this event:

- [`STH_united_earth_story.200`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.200.md) - via its own effects (not a specific option)
- [`STH_united_earth_story.201`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.201.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_united_earth_story.201`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.201.md) - from the event's own effects (not a specific option)
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 23.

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
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`)
- depth 18: [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`)
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`)
- depth 21: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`)
- depth 22: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`)
- depth 23: [`STH_united_earth_story.201`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.201.md) <- **this event**

## Flags set by this event

`demons_europe`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

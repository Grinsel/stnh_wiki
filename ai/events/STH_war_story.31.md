# STH_war_story.31

- **Type:** Event
- **ID:** `STH_war_story.31`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Primitives FED2
  - Remember this as target *"new_member_planet"*
  - **The planet:**
    - Set Carrier Flag: New Member Planet
  - **The planet:**
    - **Carrier Event:**
      - Id: STH War Story.32
- **If the following is true:**
  - **Not:** Target "new member planet" exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
    - Remember this as target *"new_member_planet"*
    - **The planet:**
      - Set Carrier Flag: New Member Planet
    - **The planet:**
      - **Carrier Event:**
        - Id: STH War Story.33
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_war_story.40](https://www.stnewhorizons.org/ai/events/STH_war_story.40.md) after 7 days

## Triggered By (2)

Events that fire this event:

- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`) - via option 3 "Destroy them."
- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.98.md) (`STH_war_story.98`) - via option 3 "Destroy them."

## Triggers (1)

Events this event fires:

- [Attack Successful](https://www.stnewhorizons.org/ai/events/STH_war_story.40.md) (`STH_war_story.40`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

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
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [New leaders to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.15.md) (`theFederation.15`)
- depth 21: [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`)
- depth 22: [`STH_war_story.31`](https://www.stnewhorizons.org/ai/events/STH_war_story.31.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_war_story.138

- **Type:** Event
- **ID:** `STH_war_story.138`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.138](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.138)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"romulan_war_started"* is set
- **Not:** Global flag *"romulan_earth_war_peace_settlement_triggered"* is set
- **Any one of:**
  - **All of:**
    - **FromFrom:**
      - Country flag *"united_federation_of_planets"* is set
    - **FromFromFrom:**
      - Country flag *"romulan_star_empire"* is set
  - **All of:**
    - **FromFrom:**
      - Country flag *"romulan_star_empire"* is set
    - **FromFromFrom:**
      - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"romulan_earth_war_peace_settlement_triggered"*
- *Log: "CHERON DEBUG: Romulan Earth War status quo fallback routed peace conference"*
- **If the following is true:**
  - **FromFrom:**
    - Country flag *"united_federation_of_planets"* is set
    - Is player-controlled
  - **FromFromFrom:**
    - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **FromFromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days
- **Otherwise, if:**
  - **FromFromFrom:**
    - Country flag *"united_federation_of_planets"* is set
    - Is player-controlled
  - **FromFrom:**
    - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **FromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days
- **Otherwise, if:**
  - **FromFrom:**
    - Country flag *"romulan_star_empire"* is set
    - Is player-controlled
  - **FromFromFrom:**
    - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **FromFromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days
- **Otherwise, if:**
  - **FromFromFrom:**
    - Country flag *"romulan_star_empire"* is set
    - Is player-controlled
  - **FromFrom:**
    - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **FromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days
- **Otherwise, if:**
  - **FromFrom:**
    - Country flag *"united_federation_of_planets"* is set
  - **FromFromFrom:**
    - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **FromFromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days
- **Otherwise:**
  - **FromFrom:**
    - Remember this as target *"romulan_earth_war_peace_counterparty"*
  - **FromFromFrom:**
    - Trigger event [STH_war_story.99](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_status_quo`
- `on_status_quo_forced`

## Triggers (1)

Events this event fires:

- [To Secure the Peace](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) (`STH_war_story.99`) - from the event's own effects (not a specific option)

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
- depth 15: [`STH_war_story.138`](https://www.stnewhorizons.org/ai/events/STH_war_story.138.md) <- **this event**

## Flags set by this event

`romulan_earth_war_peace_settlement_triggered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

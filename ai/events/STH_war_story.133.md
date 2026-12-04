# STH_war_story.133

- **Type:** Event
- **ID:** `STH_war_story.133`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.133](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.133)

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

- Remove modifier **"Cheron Frontier Confidence"**
- Remove modifier **"Hard-Won Leverage"**
- Remove modifier **"Senate Vindication"**
- Remove modifier **"War of Shadows"**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"cheron_victory_clean"* is set
- **Then do:**
  - Apply modifier **"Cheron Frontier Confidence"** for 3600 days
  - **The source:**
    - **If the following is true:**
      - Country flag *"romulan_star_empire"* is set
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_war_story.130](https://www.stnewhorizons.org/ai/events/STH_war_story.130.md) after 2 days
- **Otherwise, if:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"cheron_victory_costly"* is set
- **Then do:**
  - Apply modifier **"Hard-Won Leverage"** for 3600 days
  - **The source:**
    - **If the following is true:**
      - Country flag *"romulan_star_empire"* is set
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_war_story.130](https://www.stnewhorizons.org/ai/events/STH_war_story.130.md) after 2 days
- **Otherwise, if:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"cheron_romulan_trap_success"* is set OR Country flag *"cheron_romulan_victory"* is set
- **Then do:**
  - Apply modifier **"Senate Vindication"** for 3600 days
  - **The source:**
    - **If the following is true:**
      - Country flag *"united_federation_of_planets"* is set
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_war_story.131](https://www.stnewhorizons.org/ai/events/STH_war_story.131.md) after 2 days
- **Otherwise, if:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"cheron_romulan_feint_success"* is set
- **Then do:**
  - Apply modifier **"War of Shadows"** for 3600 days
  - **The source:**
    - **If the following is true:**
      - Country flag *"united_federation_of_planets"* is set
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_war_story.132](https://www.stnewhorizons.org/ai/events/STH_war_story.132.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [To Secure the Peace](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) (`STH_war_story.99`) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [A Federation Message after Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.130.md) (`STH_war_story.130`) - from the event's own effects (not a specific option)
- [A Romulan Message after Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.131.md) (`STH_war_story.131`) - from the event's own effects (not a specific option)
- [Romulan Message from the Shadows](https://www.stnewhorizons.org/ai/events/STH_war_story.132.md) (`STH_war_story.132`) - from the event's own effects (not a specific option)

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
- depth 15: [`STH_war_story.133`](https://www.stnewhorizons.org/ai/events/STH_war_story.133.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

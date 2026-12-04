# A Romulan Message after Cheron

- **Type:** Event
- **ID:** `STH_war_story.131`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.131](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.131)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** A Romulan Message after Cheron (text key `STH_war_story.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Praetor's court does not even feign courtesy. Their transmission presents Cheron as a lesson delivered by design: Starfleet saw what it was meant to see, advanced when it was expected to advance, and broke exactly where the Senate intended it to break.

## Description variant 2 of 2

The Romulan message arrives wrapped in the language of discipline, inevitability, and wounded Federation vanity. Cheron, they insist, has restored the proper balance of fear on the frontier and reminded Earth that open war with the Star Empire will not be fought on Federation assumptions.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- The source exists

## Options (2)

1. The Federation will not forget this.
2. Close the channel.

## Option 1 of 2: The Federation will not forget this.

Button text key: `STH_war_story.131.a`

### Effects

- **Response text:** Starfleet will study Cheron and answer it in time.
- *Dialog only - no gameplay effects*

## Option 2 of 2: Close the channel.

Button text key: `STH_war_story.131.b`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.133`](https://www.stnewhorizons.org/ai/events/STH_war_story.133.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 15: [`STH_war_story.133`](https://www.stnewhorizons.org/ai/events/STH_war_story.133.md)
- depth 16: [A Romulan Message after Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.131.md) (`STH_war_story.131`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

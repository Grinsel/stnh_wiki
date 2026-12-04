# STH_klingon_story.3000

- **Type:** Event
- **ID:** `STH_klingon_story.3000`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_klingon_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 180
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 43
- Target "klingon empire" exists
- Target "united federation of planets" exists
- Target "romulan star empire" exists
- **For any country where:**
  - Country flag *"klingon_empire"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set
  - Is player-controlled
  - Is independent
- Sth Random Maps: **no**
- **For any country where:**
  - Country flag *"romulan_star_empire"* is set
  - **Opinion Level:**
    - Who: Event Target:Klingon Empire
    - Level: at most neutral

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"narendra_3_battle_started"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"narendra_3_kdf_started"*
  - Trigger event [STH_klingon_story.3001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) after 37 days (random delay up to 12 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md) <- **this event**

## Flags set by this event

`narendra_3_battle_started`, `narendra_3_kdf_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

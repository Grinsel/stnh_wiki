# STH_hero_mission.0

- **Type:** Event
- **ID:** `STH_hero_mission.0`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.0](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_mission_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 30
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 10
- **Not:** Country flag *"STH_hero_mission.1.cooldown"* is set
- Diplomacy Missions: **yes**
- Is not an Assimilator
- Is Infester: **no**
- Is player-controlled
- **For any owned leader where:**
  - Is Hero: **yes**
  - Is Expedition Leader: **no**
  - **Not:** Leader flag *"recentDiplomaticMission"* is set
- **For any owned ship where:**
  - The leader exists
  - **The leader:**
    - Is Stnh Commander: OR Leader Class: Scientist
    - Is Hero: **yes**
    - **Not:** Leader flag *"recentDiplomaticMission"* is set
- **For any neighboring country where:**
  - Country type is **Fail text** OR Is Minor Country:
  - **None of these:**
    - Is at war with The root scope
    - Is an Assimilator empire
  - Is Neighbor Of: Root.Owner
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_hero_mission.1](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) after 90 days (random delay up to 35 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) (`STH_hero_mission.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mission.0`](https://www.stnewhorizons.org/ai/events/STH_hero_mission.0.md) <- **this event**
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.1.md) (`STH_hero_mission.1`)
- depth 2: [Organize a diplomatic conference to Typhon Pact partner capital](https://www.stnewhorizons.org/ai/events/STH_hero_mission.100.md) (`STH_hero_mission.100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

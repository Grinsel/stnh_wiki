# STH_war_story.115

- **Type:** Event
- **ID:** `STH_war_story.115`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.115](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- FROM exists
- Country flag *"romulan_star_empire"* is set
- **FROM:**
  - Country flag *"united_federation_of_planets"* is set
- **FromFromFrom:**
  - Ship flag *"ufp_cheron_task_force"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"battle_of_cheron_finished"*
- Set global flag *"battle_of_cheron_resolved"*
- Set country flag *"cheron_romulan_victory"*
- Remove country flag *"cheron_romulan_trap_success"*
- **If the following is true:**
  - Country flag *"cheron_romulan_trap_active"* is set
- **Then do:**
  - Set country flag *"cheron_romulan_trap_success"*
- Gain Unity +30, Influence +20
- **Add Static War Exhaustion:**
  - Attacker: Event Target:United Federation Of Planets
  - Location: Event Target:Planet Cheron
  - +1 Value For Planet Destruction
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - Trigger event [STH_war_story.116](https://www.stnewhorizons.org/ai/events/STH_war_story.116.md) after 2 days
- **FROM:**
  - Set country flag *"cheron_ufp_defeat"*
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_war_story.117](https://www.stnewhorizons.org/ai/events/STH_war_story.117.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Vindicated](https://www.stnewhorizons.org/ai/events/STH_war_story.116.md) (`STH_war_story.116`) - from the event's own effects (not a specific option)
- [Defeat at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.117.md) (`STH_war_story.117`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md) <- **this event**
- depth 1: [Vindicated](https://www.stnewhorizons.org/ai/events/STH_war_story.116.md) (`STH_war_story.116`)
- depth 1: [Defeat at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.117.md) (`STH_war_story.117`)

## Flags set by this event

`battle_of_cheron_finished`, `battle_of_cheron_resolved`, `cheron_romulan_trap_success`, `cheron_romulan_victory`, `cheron_ufp_defeat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

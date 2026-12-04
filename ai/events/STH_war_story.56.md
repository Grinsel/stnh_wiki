# Victory at \[planet_cheron.GetName\]

- **Type:** Event
- **ID:** `STH_war_story.56`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.56](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Victory at \[planet_cheron.GetName\] (text key `STH_war_story.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_earth_war2` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_2.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Victory at \[planet_cheron.GetName\] has done more than destroy a Romulan battle group. It has given the Federation breathing room, strengthened confidence across our member worlds, and created a rare opening to shape how this war might end.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Gain Unity +40, Influence +30
- **If the following is true:**
  - Target "romulan star empire" exists
  - Target "planet cheron" exists
- **Then do:**
  - **Add Static War Exhaustion:**
    - Attacker: Root
    - Location: Event Target:Planet Cheron
    - +1 Value For Planet Destruction
  - **If the following is true:**
    - Country flag *"cheron_plan_aggressive"* is set OR Country flag *"cheron_trap_sprung"* is set
  - **Then do:**
    - **Add Static War Exhaustion:**
      - Attacker: Root
      - Location: Event Target:Planet Cheron
      - +0.5 Value For Planet Destruction
  - **Otherwise:**
    - **Add Static War Exhaustion:**
      - Attacker: Root
      - Location: Event Target:Planet Cheron
      - +0.75 Value For Planet Destruction
- ***Behind the scenes:***
  - Set country flag *"cheron_victory"*
  - Remove country flag *"cheron_victory_clean"*
  - Remove country flag *"cheron_victory_costly"*
  - **If the following is true:**
    - Country flag *"cheron_plan_aggressive"* is set OR Country flag *"cheron_trap_sprung"* is set
  - **Then do:**
    - Set country flag *"cheron_victory_costly"*
  - **Otherwise:**
    - Set country flag *"cheron_victory_clean"*
  - Trigger event [STH_war_story.113](https://www.stnewhorizons.org/ai/events/STH_war_story.113.md) after 2 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
      - Is player-controlled
    - Trigger event [STH_war_story.126](https://www.stnewhorizons.org/ai/events/STH_war_story.126.md) after 2 days
  - Trigger event [STH_war_story.137](https://www.stnewhorizons.org/ai/events/STH_war_story.137.md) after 30 days

### Triggers events

- [The Cheron Assessment](https://www.stnewhorizons.org/ai/events/STH_war_story.113.md) (`STH_war_story.113`)
- [Cheron Reconsidered](https://www.stnewhorizons.org/ai/events/STH_war_story.126.md) (`STH_war_story.126`)
- [`STH_war_story.137`](https://www.stnewhorizons.org/ai/events/STH_war_story.137.md)

### Flags set

`cheron_victory`, `cheron_victory_clean`, `cheron_victory_costly`

## Triggered By (2)

Events that fire this event:

- [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.55.md) (`STH_war_story.55`) - via its own effects (not a specific option)
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Cheron Assessment](https://www.stnewhorizons.org/ai/events/STH_war_story.113.md) (`STH_war_story.113`) - from option 1
- [Cheron Reconsidered](https://www.stnewhorizons.org/ai/events/STH_war_story.126.md) (`STH_war_story.126`) - from option 1
- [`STH_war_story.137`](https://www.stnewhorizons.org/ai/events/STH_war_story.137.md) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`) <- **this event**

## Flags set by this event

`cheron_victory`, `cheron_victory_clean`, `cheron_victory_costly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

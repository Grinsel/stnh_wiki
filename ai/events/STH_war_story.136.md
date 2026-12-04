# STH_war_story.136

- **Type:** Event
- **ID:** `STH_war_story.136`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.136](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.136)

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

- Country flag *"united_federation_of_planets"* is set
- Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set
- Target "romulan star empire" exists
- Is at war with Target "romulan star empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "romulan star empire":**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"romulan_cheron_fleet_1"* is set
        - Num Ships: more than 0
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_1_defeated"*
- **If the following is true:**
  - **Target "romulan star empire":**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"romulan_cheron_fleet_2"* is set
        - Num Ships: more than 0
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_2_defeated"*
- **If the following is true:**
  - **Target "romulan star empire":**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"romulan_cheron_fleet_3"* is set
        - Num Ships: more than 0
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_3_defeated"*
- **If the following is true:**
  - **Target "romulan star empire":**
    - Country flag *"cheron_romulan_trap_active"* is set
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"romulan_cheron_reserve"* is set
        - Num Ships: more than 0
- **Then do:**
  - Set country flag *"romulan_cheron_reserve_defeated"*
- **If the following is true:**
  - **Target "romulan star empire":**
    - Country flag *"cheron_romulan_trap_active"* is set
  - Country flag *"romulan_cheron_fleet_1_defeated"* is set
  - Country flag *"romulan_cheron_fleet_2_defeated"* is set
  - Country flag *"romulan_cheron_fleet_3_defeated"* is set
  - Country flag *"romulan_cheron_reserve_defeated"* is set
- **Then do:**
  - *Log: "CHERON DEBUG: Federation victory audit completed trap battle"*
  - Set global flag *"battle_of_cheron_finished"*
  - Set global flag *"battle_of_cheron_resolved"*
  - Trigger event [STH_war_story.56](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) after 3 days
- **Otherwise, if:**
  - **Target "romulan star empire":**
    - **Not:** Country flag *"cheron_romulan_trap_active"* is set
  - Country flag *"romulan_cheron_fleet_1_defeated"* is set
  - Country flag *"romulan_cheron_fleet_2_defeated"* is set
  - Country flag *"romulan_cheron_fleet_3_defeated"* is set
- **Then do:**
  - *Log: "CHERON DEBUG: Federation victory audit completed battle"*
  - Set global flag *"battle_of_cheron_finished"*
  - Set global flag *"battle_of_cheron_resolved"*
  - Trigger event [STH_war_story.56](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) after 3 days
- **Otherwise:**
  - Trigger event [STH_war_story.136](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) after 15 days

## Triggered By (5)

Events that fire this event:

- [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.54.md) (`STH_war_story.54`) - via option 1 "Understood."
- [The Cheron Concentration](https://www.stnewhorizons.org/ai/events/STH_war_story.121.md) (`STH_war_story.121`) - via its own effects (not a specific option)
- [The Cheron Trap](https://www.stnewhorizons.org/ai/events/STH_war_story.122.md) (`STH_war_story.122`) - via its own effects (not a specific option)
- [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) - via its own effects (not a specific option)
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`) - from the event's own effects (not a specific option)
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) <- **this event**

## Flags set by this event

`battle_of_cheron_finished`, `battle_of_cheron_resolved`, `romulan_cheron_fleet_1_defeated`, `romulan_cheron_fleet_2_defeated`, `romulan_cheron_fleet_3_defeated`, `romulan_cheron_reserve_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

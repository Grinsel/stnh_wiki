# Victory at \[planet_cheron.GetName\]

- **Type:** Event
- **ID:** `STH_war_story.55`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.55](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_war_story.55.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- FROM exists
- **FROM:**
  - Country flag *"romulan_star_empire"* is set
- Country flag *"united_federation_of_planets"* is set
- **FromFromFrom:**
  - **The fleet:**
    - Fleet flag *"romulan_cheron_fleet_1"* is set OR Fleet flag *"romulan_cheron_fleet_2"* is set OR Fleet flag *"romulan_cheron_fleet_3"* is set OR Fleet flag *"romulan_cheron_reserve"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"romulan_star_empire"* is set
    - Country flag *"cheron_romulan_trap_active"* is set
  - **Not:** Country flag *"cheron_trap_sprung"* is set
- **Then do:**
  - Set country flag *"cheron_trap_sprung"*
- **If the following is true:**
  - **FromFromFrom:**
    - **The fleet:**
      - Fleet flag *"romulan_cheron_fleet_1"* is set
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_1_defeated"*
- **If the following is true:**
  - **FromFromFrom:**
    - **The fleet:**
      - Fleet flag *"romulan_cheron_fleet_2"* is set
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_2_defeated"*
- **If the following is true:**
  - **FromFromFrom:**
    - **The fleet:**
      - Fleet flag *"romulan_cheron_fleet_3"* is set
- **Then do:**
  - Set country flag *"romulan_cheron_fleet_3_defeated"*
- **If the following is true:**
  - **FromFromFrom:**
    - **The fleet:**
      - Fleet flag *"romulan_cheron_reserve"* is set
- **Then do:**
  - Set country flag *"romulan_cheron_reserve_defeated"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"romulan_star_empire"* is set
    - Country flag *"cheron_romulan_trap_active"* is set
  - Country flag *"romulan_cheron_fleet_1_defeated"* is set
  - Country flag *"romulan_cheron_fleet_2_defeated"* is set
  - Country flag *"romulan_cheron_fleet_3_defeated"* is set
  - Country flag *"romulan_cheron_reserve_defeated"* is set
- **Then do:**
  - Set global flag *"battle_of_cheron_finished"*
  - Set global flag *"battle_of_cheron_resolved"*
  - Trigger event [STH_war_story.56](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) after 3 days
- **Otherwise, if:**
  - **None of the following:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"cheron_romulan_trap_active"* is set
  - Country flag *"romulan_cheron_fleet_1_defeated"* is set
  - Country flag *"romulan_cheron_fleet_2_defeated"* is set
  - Country flag *"romulan_cheron_fleet_3_defeated"* is set
- **Then do:**
  - Set global flag *"battle_of_cheron_finished"*
  - Set global flag *"battle_of_cheron_resolved"*
  - Trigger event [STH_war_story.56](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`)
- depth 7: [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.55.md) (`STH_war_story.55`) <- **this event**

## Flags set by this event

`battle_of_cheron_finished`, `battle_of_cheron_resolved`, `cheron_trap_sprung`, `romulan_cheron_fleet_1_defeated`, `romulan_cheron_fleet_2_defeated`, `romulan_cheron_fleet_3_defeated`, `romulan_cheron_reserve_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

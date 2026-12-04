# Diplomatic Conference

- **Type:** Event
- **ID:** `STH_expedition_4.520`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.520](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.520)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Conference (text key `STH_expedition_4.520.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] reporting in from our expedition. whilst traversing deep space we have been contacted by \[STH_expedition_4_rival_1.GetName\] and \[STH_expedition_4_rival_2.GetName\]. Two rival empires who are spiralling closer and closer to the brink of war. We have been asked to facilitate a conference between the two sides in a bid to stablise the region.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **For any relation where:**
  - Is independent
  - Num Rivals: more than 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"situation_expedition_lembatta_star_cluster_temp"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"expedition_lembatta_star_cluster_leader_1"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_2"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_3"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_4"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_5"* is set
    - Remember this as target *"sth_expedition_hero_Leader_1"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sth_expedition_hero_Leader_1"* is set
    - Remember this as target *"sth_expedition_hero_Leader_1"*
- **Random Relation:**
  - **Where:**
    - Is independent
    - Num Rivals: more than 2
  - Remember this as target *"STH_expedition_4_rival_1"*
  - Set country flag *"STH_expedition_4_rival_1"* (10 days)
  - **Random Rival Country:**
    - **Where:**
      - **None of these:**
        - Country flag *"undine_vanguard"* is set
        - Country flag *"the_borg_collective"* is set
    - Set country flag *"STH_expedition_4_rival_2"* (10 days)
    - Remember this as target *"STH_expedition_4_rival_2"*

## Options (2)

1. Offer to help.
2. It is not our place.

## Option 1 of 2: Offer to help.

Button text key: `STH_expedition.520.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 50

### Effects

- Small Fixed Influence Cost: **yes**
- **Target "sth expedition hero Leader 1":**
  - +40 Add Experience
- **Target "STH expedition 4 rival 1":**
  - Trigger event [STH_expedition_4.521](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) after 3 days

### Triggers events

- [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)

## Option 2 of 2: It is not our place.

Button text key: `STH_expedition.520.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`) - from option 1

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`) <- **this event**

## Flags set by this event

`STH_expedition_4_rival_1`, `STH_expedition_4_rival_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

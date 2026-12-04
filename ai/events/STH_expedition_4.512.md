# Inbound Communications

- **Type:** Event
- **ID:** `STH_expedition_4.512`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.512](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.512)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Inbound Communications (text key `STH_expedition_4.512.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

You speak well \[sth_expedition_hero_Leader_1.GetName\], if this is how all members of your species do business then perhaps there is hope for a better relationship between \[Root.GetName\] and my people.

## Description variant 2 of 3

Hmmm you have convinced us for now Captain, but only just we shall let this incident pass and allow you to continue on your way with no further ill will between our two sides.. But do not test our patience again.

## Description variant 3 of 3

You are perhaps lucky that your vessel is so well-armed and that we are not equipped to do battle today. We concede and you may continue on your way with the begrudging respect of those you have faced today.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Not:** Country flag *"sth_expedition_recalled"* is set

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
- **Pick a random country:**
  - **Where:**
    - Country flag *"expedition_4_tresspass_country"* is set
  - Remember this as target *"expedition_4_tresspass_country"*

## Options (3)

1. This is it. All available power to weapons!
2. This is it. All available power to weapons!
3. This is it. All available power to weapons!

## Option 1 of 3: This is it. All available power to weapons!

Button text key: `STH_expedition.512.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_a"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +200 Add Experience
- **Target "expedition 4 tresspass country":**
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope

## Option 2 of 3: This is it. All available power to weapons!

Button text key: `STH_expedition.512.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_b"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +100 Add Experience
- **Target "expedition 4 tresspass country":**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope

## Option 3 of 3: This is it. All available power to weapons!

Button text key: `STH_expedition.512.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_c"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +300 Add Experience
- **Target "expedition 4 tresspass country":**
  - Apply opinion modifier *"opinion_large_boost"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`) - via option 2 "Confront.", option 3 "Negotiate."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`)
- depth 2: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) (`STH_expedition_4.512`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

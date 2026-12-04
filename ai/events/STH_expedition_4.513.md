# Inbound Communications

- **Type:** Event
- **ID:** `STH_expedition_4.513`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.513](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.513)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Inbound Communications (text key `STH_expedition_4.513.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

If you think that pathetic attempt at convincing us stood any chance of succeeding then you are a bigger fool than we 1st thought \[sth_expedition_hero_Leader_1.GetSpeciesName\], you will leave our territory now or you will leave it chased by torpedoes!

## Description variant 2 of 3

Despite your best attempts and obvious charm, our leadership remains unconvinced that we should allow you to remain in our space, so with regret we must asked you to leave or risk a much larger diplomatic incident.

## Description variant 3 of 3

Your pathetic attempts to force us to back down have only strengthened our resolve to see the back of your Starship. Leave our space now or we open fire!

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

## Options (1)

1. That was a close call.

## Option 1 of 1: That was a close call.

Button text key: `STH_expedition.513.a`

### Effects

- **Target "sth expedition hero Leader 1":**
  - -50 Add Experience
- Apply opinion modifier *"opinion_insult"* towards Target "expedition 4 tresspass country"
- **Add Trust:**
  - `amount = -75`
  - Who: Event Target:Expedition 4 Tresspass Country
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:Expedition 4 Tresspass Country
  - `days = 360`
- **Target "expedition 4 tresspass country":**
  - **Add Trust:**
    - `amount = -75`
    - Who: Root
  - Apply opinion modifier *"opinion_insult"* towards The root scope
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Root
    - `days = 360`

## Triggered By (1)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`) - via option 2 "Confront.", option 3 "Negotiate."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`)
- depth 2: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) (`STH_expedition_4.513`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

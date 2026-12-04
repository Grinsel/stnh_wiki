# Inbound Communications

- **Type:** Event
- **ID:** `STH_expedition_4.511`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.511](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.511)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Inbound Communications (text key `STH_expedition_4.511.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greeting Captain \[sth_expedition_hero_Leader_1.GetName\], we notice that your ship appears to have wandered into territory that has recently been claimed by \[expedition_4_tresspass_country.GetName\], no doubt you were unaware of this and already planning on leaving?

## Description variant 2 of 4

Attention Captain \[sth_expedition_hero_Leader_1.GetName\], your vessel has trespassed in recently claimed \[expedition_4_tresspass_country.GetName\] territory, you will vacate this region immediately and hand over any research that you illegally obtained, before we turn our ships weapons on you.

## Description variant 3 of 4

You are in the space of \[expedition_4_tresspass_country.GetName\] we do not care why you are here, only that you leave now!

## Description variant 4 of 4

Hello Captain \[sth_expedition_hero_Leader_1.GetName\], you may not be aware that we have laid claim to this region and the research opportunities within, we do not desire conflict, but we are not looking to share this region of space. For now, we are content to discuss the situation peacefully.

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

1. This is a disaster.
2. Confront.
3. Negotiate.

## Option 1 of 3: This is a disaster.

Button text key: `STH_expedition.511.a`

### Effects

- Small Fixed Influence Cost: **yes**
- **Target "sth expedition hero Leader 1":**
  - -100 Add Experience

## Option 2 of 3: Confront.

Button text key: `STH_expedition.511.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 2`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 1.25`
        - **For any owned leader where:**
          - Is Hero: **yes**
      - Trigger event [STH_expedition_4.512](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) after 1 days
    - **50:**
      - **Modifier:**
        - `factor = 4`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has Total Skill: fewer than 2
      - **Modifier:**
        - `factor = 4`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has trait **Corrupt** OR Has trait **Corrupt 2**
      - **Modifier:**
        - `factor = 1.25`
        - **For any owned leader where:**
          - Is Hero: **no**
      - Trigger event [STH_expedition_4.513](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) after 1 days
    - **20:**
      - **Modifier:**
        - `factor = 2`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - +3 Has Total Skill
      - Trigger event [STH_expedition_4.514](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) (`STH_expedition_4.512`)
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) (`STH_expedition_4.513`)
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) (`STH_expedition_4.514`)

## Option 3 of 3: Negotiate.

Button text key: `STH_expedition.511.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 2`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 2.5`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Is Hero: **yes**
      - Trigger event [STH_expedition_4.512](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) after 1 days
    - **20:**
      - **Modifier:**
        - `factor = 4`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has Total Skill: fewer than 2
      - **Modifier:**
        - `factor = 4`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Has trait **Corrupt** OR Has trait **Corrupt 2**
      - **Modifier:**
        - `factor = 1.25`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - Is Hero: **no**
      - Trigger event [STH_expedition_4.513](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) after 1 days
    - **30:**
      - **Modifier:**
        - `factor = 2`
        - **For any owned leader where:**
          - Leader flag *"sth_expedition_hero_Leader_1"* is set
          - +3 Has Total Skill
      - Trigger event [STH_expedition_4.514](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) (`STH_expedition_4.512`)
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) (`STH_expedition_4.513`)
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) (`STH_expedition_4.514`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Set country flag *"STH_expedition_4_512_a"* (5 days)
    - **33:**
      - Set country flag *"STH_expedition_4_512_b"* (5 days)
    - **33:**
      - Set country flag *"STH_expedition_4_512_c"* (5 days)

## Triggered By (1)

Events that fire this event:

- [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`) - via option 1 "Battle stations!"

## Triggers (3)

Events this event fires:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) (`STH_expedition_4.512`) - from option 2, option 3
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) (`STH_expedition_4.513`) - from option 2, option 3
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) (`STH_expedition_4.514`) - from option 2, option 3

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`)
- depth 2: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`) <- **this event**

## Flags set by this event

`STH_expedition_4_512_a`, `STH_expedition_4_512_b`, `STH_expedition_4_512_c`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

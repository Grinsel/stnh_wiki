# New Empire Discovered!

- **Type:** Event
- **ID:** `STH_expedition_4.500`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.500](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** New Empire Discovered! (text key `STH_expedition_4.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] updating whilst on an expedition, my communications officer has reported we have received the location of a previously undiscovered empire.

Should we proceed with First Contact?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 110
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 35
- **Any one of:**
  - **All of:**
    - Country flag *"alpha_beta_empire"* is set
    - **For any country where:**
      - **Not:** Has Established Contact: Root
      - Country flag *"alpha_beta_empire"* is set
  - **All of:**
    - Country flag *"delta_empire"* is set
    - **For any country where:**
      - **Not:** Has Established Contact: Root
      - Country flag *"delta_empire"* is set
  - **All of:**
    - Country flag *"gamma_empire"* is set
    - **For any country where:**
      - **Not:** Has Established Contact: Root
      - Country flag *"gamma_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"situation_expedition_lembatta_star_cluster_temp"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"expedition_lembatta_star_cluster_leader_1"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_2"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_3"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_4"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_5"* is set
    - Remember this as target *"sth_expedition_hero_Leader_1"*
    - Remember this as target *"expo_leader"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sth_expedition_hero_Leader_1"* is set
    - Remember this as target *"sth_expedition_hero_Leader_1"*
    - Remember this as target *"expo_leader"*
- **If the following is true:**
  - Country flag *"alpha_beta_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"alpha_beta_empire"* is set
      - **Not:** Has Established Contact: Root
    - Remember this as target *"expedition4_target_alpahabeta"*
- **If the following is true:**
  - Country flag *"delta_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"delta_empire"* is set
      - **Not:** Has Established Contact: Root
    - Remember this as target *"expedition4_target_delta"*
- **If the following is true:**
  - Country flag *"gamma_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"gamma_empire"* is set
      - **Not:** Has Established Contact: Root
    - Remember this as target *"expedition4_target_gamma"*

## Options (4)

1. Send in the Diplomats.
2. Send in the Diplomats.
3. Send in the Diplomats.
4. Now is not the time.

## Option 1 of 4: Send in the Diplomats.

Button text key: `STH_expedition_4.500.a`

### Shows if

The option is only shown if:

- Target "expedition4 target alpahabeta" exists

### Effects

- **Establish Contact:**
  - Who: Event Target:Expedition4 Target Alpahabeta
- **Target "sth expedition hero Leader 1":**
  - +200 Add Experience

## Option 2 of 4: Send in the Diplomats.

Button text key: `STH_expedition_4.500.a`

### Shows if

The option is only shown if:

- Target "expedition4 target delta" exists

### Effects

- **Establish Contact:**
  - Who: Event Target:Expedition4 Target Delta
- **Target "sth expedition hero Leader 1":**
  - +200 Add Experience

## Option 3 of 4: Send in the Diplomats.

Button text key: `STH_expedition_4.500.a`

### Shows if

The option is only shown if:

- Target "expedition4 target gamma" exists

### Effects

- **Establish Contact:**
  - Who: Event Target:Expedition4 Target Gamma
- **Target "sth expedition hero Leader 1":**
  - +200 Add Experience

## Option 4 of 4: Now is not the time.

Button text key: `STH_expedition_4.500.b`

### Effects

- **Target "sth expedition hero Leader 1":**
  - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [New Empire Discovered!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.500.md) (`STH_expedition_4.500`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Intelligence Report Received

- **Type:** Event
- **ID:** `STH_expedition_4.530`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.530](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.530)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Intelligence Report Received (text key `STH_expedition_4.530.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] reporting in from our expedition. We have been approached by an individual fleeing the \[STH_expedition_4_530_a_target.GetName\] they claim to be a high-ranking civilian industrialist who has important intel on his former employers and is willing to share in exchange for asylum.

Whilst \[STH_expedition_4_530_a_target.GetName\] will be unlikely to be able to prove we are sheltering their former citizen, it is likely they will still suspect our involvement.

## Description variant 2 of 3

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] reporting in from our expedition. We have been hailed by a trader who claims to have intel on \[STH_expedition_4_530_b_target.GetName\], our security experts have taken a look at the findings and believe that whilst most of the information on sale is worthless, there are elements of useful data within the offering.

This information is on sale for a no doubt inflated Latinum price.

## Description variant 3 of 3

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] reporting in from our expedition. \[Root.GetName\] Intel has contacted us, to request we extract one of their operatives, who has been operating undercover within \[STH_expedition_4_530_c_target.GetName\] space.

The data obtained will no doubt be of the highest quality, but retrieving will come at a cost.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set
- Years passed: more than 30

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
- **If the following is true:**
  - Country flag *"STH_expedition_4_530_a"* is set
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - **Opinion Level:**
        - Who: Root
        - Level: at most neutral
    - Remember this as target *"STH_expedition_4_530_a_target"*
- **If the following is true:**
  - Country flag *"STH_expedition_4_530_b"* is set
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - **Opinion Level:**
        - Who: Root
        - Level: at least neutral
    - Remember this as target *"STH_expedition_4_530_b_target"*
- **If the following is true:**
  - Country flag *"STH_expedition_4_530_c"* is set
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Is a normal country
      - Has Rival: Root
    - Remember this as target *"STH_expedition_4_530_c_target"*

## Options (4)

1. Obtain the Intel.
2. Obtain the Intel.
3. Obtain the Intel.
4. Disregard the Intel.

## Option 1 of 4: Obtain the Intel.

Button text key: `STH_expedition.530.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_530_a"* is set

### Effects

- Gain 30 intel on Target "STH expedition 4 530 a target"
- **Target "sth expedition hero Leader 1":**
  - +75 Add Experience
- **Target "STH expedition 4 530 a target":**
  - Apply opinion modifier *"opinion_concerned"* towards The root scope

## Option 2 of 4: Obtain the Intel.

Button text key: `STH_expedition.530.a`

### Requires

The option can only be picked if:

- Has Latinum: Amount: more than 149

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_530_b"* is set

### Effects

- Gain Latinum -150
- Gain 25 intel on Target "STH expedition 4 530 b target"
- **Target "sth expedition hero Leader 1":**
  - +75 Add Experience

## Option 3 of 4: Obtain the Intel.

Button text key: `STH_expedition.530.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 299

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_530_c"* is set

### Effects

- Huge Fixed Influence Cost: **yes**
- Gain 45 intel on Target "STH expedition 4 530 c target"
- **Target "sth expedition hero Leader 1":**
  - +175 Add Experience

## Option 4 of 4: Disregard the Intel.

Button text key: `STH_expedition.530.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Intelligence Report Received](https://www.stnewhorizons.org/ai/events/STH_expedition_4.530.md) (`STH_expedition_4.530`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

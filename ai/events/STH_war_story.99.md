# To Secure the Peace

- **Type:** Event
- **ID:** `STH_war_story.99`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.99](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** To Secure the Peace (text key `STH_war_story.99.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

With victory at Cheron still fresh in the minds of both governments, the Federation enters these discussions with unusual confidence. The Romulan offensive has been checked, our frontier steadied, and this is a rare chance to define a peace that may actually hold.

## Description variant 2 of 6

Cheron gave us the leverage we needed, but at a cost no one in the Council can ignore. If that sacrifice is to mean anything, then the peace we shape now must do more than pause the war; it must make another one harder to begin.

## Description variant 3 of 6

Cheron has settled at least one question in the Senate: the Federation can be checked. With Starfleet bloodied and Romulan prestige restored, the Star Empire sees little reason to turn battlefield advantage into a reckless peace.

## Description variant 4 of 6

The repulse at Cheron has strengthened the Star Empire's hand. Federation confidence has been shaken, our own authority reaffirmed, and the peace now under discussion will be judged by whether it preserves that advantage rather than squanders it.

## Description variant 5 of 6

The memory of Cheron weighs heavily over these talks. The Federation has been checked in the field, and any peace we secure now may need to favor stability over ambition if we are to prevent a worse settlement later.

## Description variant 6 of 6

Relations with the \[From.GetName\] have been strained recently. As such, \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has proposed the establishment of a Neutral Zone along the shared border, lasting for a period of 25 years.

Note: Systems along the border of both the \[Root.GetName\] and the \[From.GetName\] will be temporarily ceded to establish the Neutral Zone.

## Options (7)

1. Propose a Neutral Zone.
2. Propose a 25 Year Neutral Zone.
3. Propose a 50 Year Neutral Zone.
4. Propose a 100 Year Neutral Zone.
5. Propose an indefinite Neutral Zone.
6. Establish only a Truce.
7. No agreement is required.

## Option 1 of 7: Propose a Neutral Zone.

Button text key: `STH_war_story.99.a`

### Shows if

The option is only shown if:

- Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.

### Effects

- ***Behind the scenes:***
  - Set country flag *"cheron_peace_settlement_accepted"*
  - Trigger event [STH_war_story.101](https://www.stnewhorizons.org/ai/events/STH_war_story.101.md) after 1 days
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:romulan_star_empire
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:Romulan Star Empire
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **More likely (x2)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_clean"* is set
- **More likely (x1.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_costly"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **Less likely (x0.6)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Triggers events

- [The Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_war_story.101.md) (`STH_war_story.101`)

### Flags set

`cheron_peace_settlement_accepted`

## Option 2 of 7: Propose a 25 Year Neutral Zone.

Button text key: `STH_war_story.99.b`

### Shows if

The option is only shown if:

- **Not:** Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
- **For any neighboring country where:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"cheron_peace_settlement_accepted"*
  - Trigger event [STH_war_story.100](https://www.stnewhorizons.org/ai/events/STH_war_story.100.md)
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:romulan_star_empire
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:Romulan Star Empire
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **More likely (x2)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_clean"* is set
- **More likely (x1.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_costly"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **Less likely (x0.6)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Triggers events

- [`STH_war_story.100`](https://www.stnewhorizons.org/ai/events/STH_war_story.100.md)

### Flags set

`cheron_peace_settlement_accepted`

## Option 3 of 7: Propose a 50 Year Neutral Zone.

Button text key: `STH_war_story.99.c`

### Shows if

The option is only shown if:

- **Not:** Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
- **For any neighboring country where:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"cheron_peace_settlement_accepted"*
  - Trigger event [STH_war_story.102](https://www.stnewhorizons.org/ai/events/STH_war_story.102.md)
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:romulan_star_empire
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:Romulan Star Empire
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **More likely (x2)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_clean"* is set
- **More likely (x1.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_costly"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **Less likely (x0.6)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Triggers events

- [`STH_war_story.102`](https://www.stnewhorizons.org/ai/events/STH_war_story.102.md)

### Flags set

`cheron_peace_settlement_accepted`

## Option 4 of 7: Propose a 100 Year Neutral Zone.

Button text key: `STH_war_story.99.d`

### Shows if

The option is only shown if:

- **Not:** Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
- **For any neighboring country where:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"cheron_peace_settlement_accepted"*
  - Trigger event [STH_war_story.103](https://www.stnewhorizons.org/ai/events/STH_war_story.103.md)
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:romulan_star_empire
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:Romulan Star Empire
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **More likely (x2)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_clean"* is set
- **More likely (x1.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_costly"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **Less likely (x0.6)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Triggers events

- [`STH_war_story.103`](https://www.stnewhorizons.org/ai/events/STH_war_story.103.md)

### Flags set

`cheron_peace_settlement_accepted`

## Option 5 of 7: Propose an indefinite Neutral Zone.

Button text key: `STH_war_story.99.e`

### Shows if

The option is only shown if:

- **Not:** Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
- **For any neighboring country where:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Set country flag *"cheron_peace_settlement_accepted"*
  - Trigger event [STH_war_story.104](https://www.stnewhorizons.org/ai/events/STH_war_story.104.md)
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:romulan_star_empire
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:Romulan Star Empire
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - **Set Truce:**
      - **Target:** event_target:united_federation_of_planets
      - Type: War
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **yes**
      - +3600 Forced
    - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **More likely (x2)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_clean"* is set
- **More likely (x1.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory_costly"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **Less likely (x0.6)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **Less likely (x0.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Triggers events

- [`STH_war_story.104`](https://www.stnewhorizons.org/ai/events/STH_war_story.104.md)

### Flags set

`cheron_peace_settlement_accepted`

## Option 6 of 7: Establish only a Truce.

Button text key: `STH_war_story.99.f`

### Effects

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Set country flag *"cheron_peace_settlement_accepted"*
  - **Set Truce:**
    - **Target:** event_target:romulan_star_empire
    - Type: War
  - **Set Closed Borders:**
    - Who: Event Target:Romulan Star Empire
    - Status: **yes**
    - +3600 Forced
  - End Rivalry: Event Target:Romulan Star Empire
- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - Set country flag *"cheron_peace_settlement_accepted"*
  - **Set Truce:**
    - **Target:** event_target:united_federation_of_planets
    - Type: War
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **yes**
    - +3600 Forced
  - End Rivalry: Event Target:United Federation Of Planets

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Less likely (x0.5)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_victory"* is set
- **More likely (x2)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_feint_success"* is set
- **More likely (x1.75)** if Country flag *"united_federation_of_planets"* is set AND Country flag *"cheron_ufp_defeat"* is set
- **More likely (x1.75)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_victory"* is set
- **More likely (x1.5)** if Country flag *"romulan_star_empire"* is set AND Country flag *"cheron_romulan_trap_success"* is set

### Flags set

`cheron_peace_settlement_accepted`

## Option 7 of 7: No agreement is required.

Button text key: `STH_war_story.99.g`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.156](https://www.stnewhorizons.org/ai/events/theFederation.156.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Country flag *"cheron_peace_settlement_accepted"* is set
- **Then do:**
  - Trigger event [STH_war_story.133](https://www.stnewhorizons.org/ai/events/STH_war_story.133.md) after 1 days
  - Remove country flag *"cheron_peace_settlement_accepted"*
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Every Owned Ship:**
    - Remove ship flag *"ufp_cheron_task_force"*
  - **For every owned fleet:**
    - Remove fleet flag *"ufp_cheron_task_force"*
  - Remove country flag *"cheron_operation_pending"*
  - Remove country flag *"cheron_plan_aggressive"*
  - Remove country flag *"cheron_plan_measured"*
  - Remove country flag *"cheron_plan_logistical"*
  - Remove country flag *"cheron_intel_andorian"*
  - Remove country flag *"cheron_intel_aenar"*
  - Remove country flag *"cheron_victory"*
  - Remove country flag *"cheron_victory_clean"*
  - Remove country flag *"cheron_victory_costly"*
  - Remove country flag *"cheron_ufp_defeat"*
  - Remove country flag *"cheron_peace_settlement_accepted"*
  - Remove country flag *"romulan_cheron_reserve_defeated"*
  - Remove country flag *"cheron_trap_sprung"*
  - Remove country flag *"cheron_feint_confirmed"*
- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - Remove country flag *"cheron_romulan_plan_locked"*
  - Remove country flag *"cheron_romulan_commit"*
  - Remove country flag *"cheron_romulan_trap"*
  - Remove country flag *"cheron_romulan_feint"*
  - Remove country flag *"cheron_romulan_trap_active"*
  - Remove country flag *"cheron_romulan_feint_executed"*
  - Remove country flag *"cheron_romulan_feint_success"*
  - Remove country flag *"cheron_romulan_victory"*
  - Remove country flag *"cheron_romulan_trap_success"*
  - Remove country flag *"cheron_peace_settlement_accepted"*
  - **For every owned fleet:**
    - Remove fleet flag *"romulan_cheron_fleet_1"*
    - Remove fleet flag *"romulan_cheron_fleet_2"*
    - Remove fleet flag *"romulan_cheron_fleet_3"*
    - Remove fleet flag *"romulan_cheron_reserve"*
- **The source:**
  - **If the following is true:**
    - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Every Owned Ship:**
      - Remove ship flag *"ufp_cheron_task_force"*
    - **For every owned fleet:**
      - Remove fleet flag *"ufp_cheron_task_force"*
    - Remove country flag *"cheron_operation_pending"*
    - Remove country flag *"cheron_plan_aggressive"*
    - Remove country flag *"cheron_plan_measured"*
    - Remove country flag *"cheron_plan_logistical"*
    - Remove country flag *"cheron_intel_andorian"*
    - Remove country flag *"cheron_intel_aenar"*
    - Remove country flag *"cheron_victory"*
    - Remove country flag *"cheron_victory_clean"*
    - Remove country flag *"cheron_victory_costly"*
    - Remove country flag *"cheron_ufp_defeat"*
    - Remove country flag *"cheron_peace_settlement_accepted"*
    - Remove country flag *"romulan_cheron_reserve_defeated"*
    - Remove country flag *"cheron_trap_sprung"*
    - Remove country flag *"cheron_feint_confirmed"*
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
  - **Then do:**
    - Remove country flag *"cheron_romulan_plan_locked"*
    - Remove country flag *"cheron_romulan_commit"*
    - Remove country flag *"cheron_romulan_trap"*
    - Remove country flag *"cheron_romulan_feint"*
    - Remove country flag *"cheron_romulan_trap_active"*
    - Remove country flag *"cheron_romulan_feint_executed"*
    - Remove country flag *"cheron_romulan_feint_success"*
    - Remove country flag *"cheron_romulan_victory"*
    - Remove country flag *"cheron_romulan_trap_success"*
    - Remove country flag *"cheron_peace_settlement_accepted"*
    - **For every owned fleet:**
      - Remove fleet flag *"romulan_cheron_fleet_1"*
      - Remove fleet flag *"romulan_cheron_fleet_2"*
      - Remove fleet flag *"romulan_cheron_fleet_3"*
      - Remove fleet flag *"romulan_cheron_reserve"*

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.138`](https://www.stnewhorizons.org/ai/events/STH_war_story.138.md) - via its own effects (not a specific option)

## Triggers (7)

Events this event fires:

- [`STH_war_story.100`](https://www.stnewhorizons.org/ai/events/STH_war_story.100.md) - from option 2
- [The Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_war_story.101.md) (`STH_war_story.101`) - from option 1
- [`STH_war_story.102`](https://www.stnewhorizons.org/ai/events/STH_war_story.102.md) - from option 3
- [`STH_war_story.103`](https://www.stnewhorizons.org/ai/events/STH_war_story.103.md) - from option 4
- [`STH_war_story.104`](https://www.stnewhorizons.org/ai/events/STH_war_story.104.md) - from option 5
- [`STH_war_story.133`](https://www.stnewhorizons.org/ai/events/STH_war_story.133.md) - from the event's own effects (not a specific option)
- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`) - from option 7

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`)
- depth 13: [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`)
- depth 14: [To Secure the Peace](https://www.stnewhorizons.org/ai/events/STH_war_story.99.md) (`STH_war_story.99`) <- **this event**

## Flags set by this event

`cheron_peace_settlement_accepted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

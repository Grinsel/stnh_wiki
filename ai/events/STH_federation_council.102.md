# Federation Council Session

- **Type:** Event
- **ID:** `STH_federation_council.102`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.102](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Session (text key `STH_federation_council.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings President \[root.GetRulerName\], the United Federation of Planets extra-ordinary session of the council is now in session. There are a number of topics on the table for discussion today.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"federation_council_country_cooldown"* is set

## Description variant 2 of 2

Greetings President \[root.GetRulerName\], the Federation Council is still reconvening following the previous session, please allow us more time before calling the next unplanned session.

**Condition** (this text is used if):

- Country flag *"federation_council_country_cooldown"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"federation_council_country_in_session"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"federation_council_country_in_session"* (10 days)
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_01"* is set
  - Remove country flag *"member_world_manage_01"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_02"* is set
  - Remove country flag *"member_world_manage_02"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_03"* is set
  - Remove country flag *"member_world_manage_03"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_04"* is set
  - Remove country flag *"member_world_manage_04"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_05"* is set
  - Remove country flag *"member_world_manage_05"*
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_seen_already"* is set
  - Remove country flag *"member_world_seen_already"*

## Options (13)

1. Why am I unable to make a decision today.
2. Manage Member Worlds.
3. Recall all Ships from active operations.
4. Remove Member Worlds from our Alliances.
5. Reclaim systems from Member Worlds.
6. Request War Support.
7. Change the Federation Flag.
8. Galactic Politics.
9. Remove all Members Fleets.
10. Share all Tech with Member Worlds.
11. Coalition Outreach.
12. Return to Previous Menu.
13. Bring Council Session to an end.

## Option 1 of 13: Why am I unable to make a decision today.

Button text key: `STH_federation_council.102.b`

### Shows if

The option is only shown if:

- Country flag *"federation_council_country_cooldown"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Please wait 60 days from the last major decision made before setting up a new Council session.
- Custom Gui: Enclave Curator Option

## Option 2 of 13: Manage Member Worlds.

Button text key: `theFederation.90.n`

**Tooltip:** *Manage several aspects of the Member Worlds setup, including Starbase level, funds and fleets.* (key `theFederation.90.n.tooltip`)

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Has Active Tradition: Multicultural Collaboration

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1200](https://www.stnewhorizons.org/ai/events/theFederation.1200.md)
- Set country flag *"federation_council_country_cooldown"* (60 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 40`

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`)

### Flags set

`federation_council_country_cooldown`

## Option 3 of 13: Recall all Ships from active operations.

Button text key: `theFederation.90.l`

**Tooltip:** *Recall any ship currently current on expedition, or locked in a planned activity.* (key `theFederation.90.l.tooltip`)

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- **Any one of:**
  - **Country Has Situation:**
    - SITUATION: Expedition: To Boldly Go
  - **Country Has Situation:**
    - SITUATION: Expedition: To Boldly Go
  - **Country Has Situation:**
    - SITUATION: Expedition: To Boldly Go
  - **Country Has Situation:**
    - SITUATION: Flagship Expedition: To Boldly Go
- **Any one of:**
  - **For any owned fleet where:**
    - Fleet flag *"gamma_mission_fleet_1"* is set OR Fleet flag *"gamma_mission_fleet_2"* is set OR Fleet flag *"gamma_mission_fleet_3"* is set
  - **For any owned ship where:**
    - Ship flag *"sth_expedition_ship"* is set OR Ship flag *"sth_expedition_hero_ship"* is set OR Ship flag *"sth_expedition_flagship"* is set OR Ship flag *"sth_expedition_ship2"* is set OR Ship flag *"sth_expedition_ship3"* is set

### Effects

- **Every Controlled Fleet:**
  - **Where:**
    - **Any one of:**
      - Fleet flag *"gamma_mission_fleet_1"* is set
      - Fleet flag *"gamma_mission_fleet_2"* is set
      - Fleet flag *"gamma_mission_fleet_3"* is set
      - Fleet flag *"sth_expedition_flagship"* is set
      - Fleet flag *"sth_expedition_ship"* is set
      - Fleet flag *"sth_expedition_hero_ship"* is set
      - Fleet flag *"party_ship"* is set
      - **For any owned ship where:**
        - Ship flag *"sth_expedition_ship"* is set OR Ship flag *"sth_expedition_hero_ship"* is set OR Ship flag *"sth_expedition_flagship"* is set OR Ship flag *"sth_expedition_ship2"* is set OR Ship flag *"sth_expedition_ship3"* is set
  - Set Event Locked: **no**
  - **The leader:**
    - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_1"* is set
  - **Then do:**
    - Remove fleet flag *"gamma_mission_fleet_1"*
    - **The leader:**
      - Remove leader flag *"gamma_mission_leader_1"*
      - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_2"* is set
  - **Then do:**
    - Remove fleet flag *"gamma_mission_fleet_2"*
    - **The leader:**
      - Remove leader flag *"gamma_mission_leader_2"*
      - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
  - **Then do:**
    - Remove fleet flag *"gamma_mission_fleet_3"*
    - **The leader:**
      - Remove leader flag *"gamma_mission_leader_3"*
      - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"sth_expedition_ship"* is set
  - **Then do:**
    - Remove fleet flag *"sth_expedition_ship"*
    - **The leader:**
      - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"sth_expedition_ship2"* is set
  - **Then do:**
    - Remove fleet flag *"sth_expedition_ship2"*
    - **The leader:**
      - Lose trait: **On an Expedition**
  - **If the following is true:**
    - Fleet flag *"sth_expedition_ship3"* is set
  - **Then do:**
    - Remove fleet flag *"sth_expedition_ship3"*
    - **The leader:**
      - Lose trait: **On an Expedition**
  - **The owner:**
    - Set country flag *"gamma_missions_recalled"* (600 days)
    - Set country flag *"sth_expedition_recalled"* (400 days)
    - ***Behind the scenes:***
      - Remove country flag *"STH_expedition_hero1_year_1"*
      - Remove country flag *"STH_expedition_hero1_year_2"*
      - Remove country flag *"STH_expedition_hero1_year_3"*
      - Remove country flag *"sth_expedition_hero_1_ongoing"*
      - Remove country flag *"STH_expedition1_year_1"*
      - Remove country flag *"STH_expedition1_year_2"*
      - Remove country flag *"STH_expedition1_year_3"*
      - Remove country flag *"STH_expedition2_year_1"*
      - Remove country flag *"STH_expedition2_year_2"*
      - Remove country flag *"STH_expedition2_year_3"*
      - Remove country flag *"STH_expedition3_year_1"*
      - Remove country flag *"STH_expedition3_year_2"*
      - Remove country flag *"STH_expedition3_year_3"*
      - Remove country flag *"STH_expedition_flag_year_1"*
      - Remove country flag *"STH_expedition_flag_year_2"*
      - Remove country flag *"STH_expedition_flag_year_3"*
      - Remove country flag *"STH_expedition_hero_leader_1_dead"*
      - Remove country flag *"STH_expedition_hero_leader_2_dead"*
      - Remove country flag *"STH_expedition_hero_leader_3_dead"*
      - Remove country flag *"sth_expedition_leader_1_dead"*
      - Remove country flag *"sth_expedition_leader_2_dead"*
      - Remove country flag *"sth_expedition_leader_3_dead"*
      - Remove country flag *"sth_expedition_1_ongoing"*
      - Remove country flag *"sth_expedition_2_ongoing"*
      - Remove country flag *"sth_expedition_3_ongoing"*
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Expedition: To Boldly Go
      - Abort Situation: This
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Expedition: To Boldly Go
      - Abort Situation: This
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Expedition: To Boldly Go
      - Abort Situation: This
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Flagship Expedition: To Boldly Go
      - Abort Situation: This
- **Every Owned Ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship"* is set OR Ship flag *"sth_expedition_hero_ship"* is set OR Ship flag *"sth_expedition_flagship"* is set OR Ship flag *"sth_expedition_ship2"* is set OR Ship flag *"sth_expedition_ship3"* is set
  - Remove ship flag *"sth_expedition_ship"*
  - Remove ship flag *"sth_expedition_hero_ship"*
  - Remove ship flag *"sth_expedition_flagship"*
  - Remove ship flag *"sth_expedition_ship2"*
  - Remove ship flag *"sth_expedition_ship3"*
  - **The leader:**
    - Lose trait: **On an Expedition**
- Set country flag *"federation_council_country_cooldown"* (60 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`federation_council_country_cooldown`, `gamma_missions_recalled`, `sth_expedition_recalled`

## Option 4 of 13: Remove Member Worlds from our Alliances.

Button text key: `theFederation.90.k`

**Tooltip:** *All Member Worlds will be removed from our pre-existing Alliances if they are part of it.* (key `theFederation.90.k.tooltip`)

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- **For any federation ally where:**
  - Has Overlord: Event Target:United Federation Of Planets

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_onaction.550](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- Set country flag *"federation_council_country_cooldown"* (60 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)

### Flags set

`federation_council_country_cooldown`

## Option 5 of 13: Reclaim systems from Member Worlds.

Button text key: `theFederation.90.m`

**Tooltip:** *Take ownership of any system owned by the UFP member worlds, except their homesystem.* (key `theFederation.90.m.tooltip`)

### Effects

- **Every Subject:**
  - **Where:**
    - Is Ufp Member World: **yes**
  - **Every System Within Border:**
    - **Where:**
      - **Not:** Is the same as The previous scope -> The capital planet -> The star system
      - starbase exists
    - **Starbase:**
      - Transfer ownership to: The root scope
    - **Every System Planet:**
      - **Where:**
        - Is not the capital
        - Is a colony
      - Transfer ownership to: The root scope
- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Option 6 of 13: Request War Support.

Button text key: `STH_federation_council.102.c`

### Requires

The option can only be picked if:

- Is at war

### Effects

- **Random Subject:**
  - **Where:**
    - Is Ufp Member World: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Has **Fanatic Militarist** ethic
    - **Modifier:**
      - `add = 70`
      - Has **Militarist** ethic
    - **Modifier:**
      - `add = 69`
      - Has **Fanatic Authoritarian** ethic
    - **Modifier:**
      - `add = 50`
      - Has **Authoritarian** ethic
    - **Modifier:**
      - `add = 150`
      - Num Ships: more than 10
  - Set country flag *"ufp_war_member"* (3 days)
  - Remember this as target *"ufp_war_member"*
- **Random Subject:**
  - **Where:**
    - Is Ufp Member World: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Has **Fanatic Pacifist** ethic
    - **Modifier:**
      - `add = 70`
      - Has **Pacifist** ethic
    - **Modifier:**
      - `add = 200`
      - Num Ships: more than 10
  - Set country flag *"ufp_peace_member"* (3 days)
  - Remember this as target *"ufp_peace_member"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 10`
        - Target "ufp war member" exists
      - Trigger event [STH_federation_council.110](https://www.stnewhorizons.org/ai/events/STH_federation_council.110.md) after 1 days
    - **30:**
      - **Modifier:**
        - `factor = 10`
        - Target "ufp peace member" exists
      - Trigger event [STH_federation_council.111](https://www.stnewhorizons.org/ai/events/STH_federation_council.111.md) after 1 days
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.110.md) (`STH_federation_council.110`)
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.111.md) (`STH_federation_council.111`)

### Flags set

`ufp_peace_member`, `ufp_war_member`

## Option 7 of 13: Change the Federation Flag.

Button text key: `theFederation.90.o`

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.180](https://www.stnewhorizons.org/ai/events/theFederation.180.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Update the Federation Flag](https://www.stnewhorizons.org/ai/events/theFederation.180.md) (`theFederation.180`)

## Option 8 of 13: Galactic Politics.

Button text key: `theFederation.90.p`

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_policy.10](https://www.stnewhorizons.org/ai/events/STH_policy.10.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)

## Option 9 of 13: Remove all Members Fleets.

Button text key: `STH_federation_council.102.d`

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled

### Effects

- **Response text:** All of our UFP members will disband their fleets in favour of being protected by Starfleet.
- **For every country:**
  - **Where:**
    - Country type is **Ufp Member World**
    - Is a subject/vassal
  - **For every owned fleet:**
    - **Where:**
      - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Delete Fleet: This
  - Apply modifier **"Protected by Starfleet"** for -1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 10 of 13: Share all Tech with Member Worlds.

Button text key: `STH_federation_council.102.f`

**Tooltip:** *Warning: This is a resource intensive activity and can only be done every 90 days.* (key `STH_federation_council.102.f.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"recently_shared_all_tech"* is set

### Effects

- Trigger event [STH_federation_council.400](https://www.stnewhorizons.org/ai/events/STH_federation_council.400.md)
- Set country flag *"recently_shared_all_tech"* (90 days)
- Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- [`STH_federation_council.400`](https://www.stnewhorizons.org/ai/events/STH_federation_council.400.md)

### Flags set

`recently_shared_all_tech`

## Option 11 of 13: Coalition Outreach.

Button text key: `STH_policy.999.coalition_outreach`

**Tooltip:** *Review known Coalition members and attempt to draw one away from their current bloc.* (key `STH_policy.999.coalition_outreach.tooltip`)

### Requires

The option can only be picked if:

- **For any country where:**
  - Is a normal country
  - Is not an Assimilator
  - Is independent
  - Has communications with The root scope
  - Has Federation: **yes**
  - Is not federation leader
  - Is at peace
  - **Not:** Is the same as The root scope
  - **Not:** Is In Federation With: Root
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Has adopted tradition **Politicking**
- Is not an Assimilator
- Is independent
- Is at peace

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.110](https://www.stnewhorizons.org/ai/events/STH_policy.110.md)

### Triggers events

- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)

## Option 12 of 13: Return to Previous Menu.

Button text key: `STH_federation_council.102.e`

### Requires

The option can only be picked if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"theFederation_came_from_90"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Option 13 of 13: Bring Council Session to an end.

Button text key: `STH_federation_council.1.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"federation_council_country_in_session"*

## Triggered By (13)

Events that fire this event:

- [`STH_federation_council.101`](https://www.stnewhorizons.org/ai/events/STH_federation_council.101.md) - via its own effects (not a specific option)
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 5 "Reclaim systems from Member Worlds.", option 6 "Request War Support.", option 10 "Share all Tech with Member Worlds."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 4 "Federation Council Menu."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 10 "Address the Federation Council directly."
- [Update the Federation Flag](https://www.stnewhorizons.org/ai/events/theFederation.180.md) (`theFederation.180`) - via option 8 "Back."
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) - via option 7 "Back."
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 12 "Back."
- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1205.md) (`theFederation.1205`) - via option 6 "Back."
- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`) - via option 6 "Back."
- [Share Technology](https://www.stnewhorizons.org/ai/events/theFederation.1208.md) (`theFederation.1208`) - via option 2 "Back."
- [Transfer Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1210.md) (`theFederation.1210`) - via option 2 "Back."
- [Rid Member World of Crime](https://www.stnewhorizons.org/ai/events/theFederation.1212.md) (`theFederation.1212`) - via option 3 "Back."
- [Fund Building Development](https://www.stnewhorizons.org/ai/events/theFederation.1220.md) (`theFederation.1220`) - via option 11 "Back."

## Triggers (10)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 5, option 6, option 10
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.110.md) (`STH_federation_council.110`) - from option 6
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.111.md) (`STH_federation_council.111`) - from option 6
- [`STH_federation_council.400`](https://www.stnewhorizons.org/ai/events/STH_federation_council.400.md) - from option 10
- [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md) - from option 4
- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - from option 8
- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - from option 11
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 12
- [Update the Federation Flag](https://www.stnewhorizons.org/ai/events/theFederation.180.md) (`theFederation.180`) - from option 7
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) <- **this event**

## Flags set by this event

`federation_council_country_cooldown`, `federation_council_country_in_session`, `gamma_missions_recalled`, `recently_shared_all_tech`, `sth_expedition_recalled`, `ufp_peace_member`, `ufp_war_member`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

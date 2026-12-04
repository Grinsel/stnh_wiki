# STH_war.998

- **Type:** Event
- **ID:** `STH_war.998`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.998](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.998)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"sth_war_cleanup_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"sth_war_cleanup_pending"*
- **If the following is true:**
  - Target "defectorLeader" exists
- **Then do:**
  - Clear Global Event Target: DefectorLeader
- **If the following is true:**
  - Target "defectorLeader2" exists
- **Then do:**
  - Clear Global Event Target: DefectorLeader2
- Remove country flag *"sth_war_planet_occupied"*
- Remove country flag *"sth_war_planet_ongoing"*
- Remove country flag *"war_target"*
- Remove country flag *"war_country_enemy"*
- Remove country flag *"sth_war_planet_reject"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sth War Crashed Ship Planet
  - Remove planet flag *"sth_war_crashed_ship_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sth War Crashed Ship Planet 1
  - Remove planet flag *"sth_war_crashed_ship_planet_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sth War Hero Crashed Ship Planet
  - Remove planet flag *"sth_war_hero_crashed_ship_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sth War Hero Crashed Ship Planet 1
  - Remove planet flag *"sth_war_hero_crashed_ship_planet_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: War Target Planet
  - Remove planet flag *"war_target_planet"*
- Remove Point Of Interest: Sth War Scanned Ships 1
- Remove Point Of Interest: Sth War Scanned Ships 2
- Remove Point Of Interest: Sth War Scanned Ships 3
- Remove Point Of Interest: Sth War Planetary Invasion Target 1
- Remove Point Of Interest: Sth War System 1
- End event chain: *"war_planetary_invasion_chain"*
- End event chain: *"war_system_invasion_chain"*
- End event chain: *"war_hero_ship_rescue_chain"*
- **If the following is true:**
  - The capital planet exists
- **Then do:**
  - **The capital planet:**
    - **The star system:**
      - Remove star flag *"sth_war_target1"*
- **Abort Special Project:**
  - Type: Rescue Mission
- **Abort Special Project:**
  - Type: Rescue Mission
- **Abort Special Project:**
  - Type: Defector Mission
- **Abort Special Project:**
  - Type: Defector Mission

## Triggered By (1)

Events that fire this event:

- [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_hero_ship_rescue_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_groundBattle1`
- **Source file:** `STH_generic_event_chains.txt`

### `war_planetary_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_groundBattle1`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (3):** [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`), [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`), [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`)

### `war_system_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_spaceBattle3`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.104.md) (`STH_war.104`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`), [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

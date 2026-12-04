# Incoming Tactical Information

- **Type:** Event
- **ID:** `STH_war.1`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Incoming Tactical Information (text key `STH_war.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

We have an incoming transmission from our intelligence services relating to our ongoing conflict. We have identified a strategic target located on a planet within enemy space. Military command has asked that we send an invasion force to capture this planet as a priority in order to obtain the tactical information.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope
  - Set country flag *"war_target"*
  - Remember this globally as target *"war_target_saved"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is not occupied
      - Is not the capital
    - **The planet:**
      - Set Carrier Flag: War Target Planet
    - Remember this globally as target *"war_target_planet_saved"*

## Options (3)

1. OK.
2. We have no time for this.
3. We must complete our existing targets first.

## Option 1 of 3: OK.

Button text key: `STH_war.1.a`

### Effects

- Set country flag *"sth_war_planet_ongoing"* (360 days)
- ***Behind the scenes:***
  - **Begin event chain:**
    - Event Chain: War Planetary Invasion Chain
    - **Target:** THIS
- **Create a point of interest:**
  - Id: Sth War Planetary Invasion Target 1
  - Name: Planetary Invasion Target
  - Desc: Our target is identified as \[war_target_saved.GetName\].
  - Event Chain: War Planetary Invasion Chain
  - Location: Event Target:War Target Planet Saved

### Flags set

`sth_war_planet_ongoing`

## Option 2 of 3: We have no time for this.

Button text key: `STH_war.1.b`

### Effects

- **The owner:**
  - Medium Fixed Unity Cost: **yes**
- Set country flag *"sth_war_planet_reject"* (24 months)

### Flags set

`sth_war_planet_reject`

## Option 3 of 3: We must complete our existing targets first.

Button text key: `STH_war.1.c`

### Shows if

The option is only shown if:

- Country flag *"sth_war_planet_ongoing"* is set

## Triggered By (1)

Events that fire this event:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`) <- **this event**
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`)
- depth 2: [`STH_war.1001`](https://www.stnewhorizons.org/ai/events/STH_war.1001.md)
- depth 2: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`)
- depth 2: [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`)
- depth 3: [Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.11.md) (`STH_war.11`)
- depth 3: [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`)
- depth 3: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.41.md) (`STH_war.41`)
- depth 3: [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.42.md) (`STH_war.42`)
- depth 3: [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.43.md) (`STH_war.43`)
- depth 3: [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`)
- depth 4: [Federation Flagship Ready to Respond](https://www.stnewhorizons.org/ai/events/STH_war.22.md) (`STH_war.22`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_planetary_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_groundBattle1`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (3):** [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`), [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`), [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md)

## Flags set by this event

`sth_war_planet_ongoing`, `sth_war_planet_reject`, `war_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

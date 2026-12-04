# Strategic Target Identified

- **Type:** Event
- **ID:** `STH_war.3`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.3](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Strategic Target Identified (text key `STH_war.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our forces have decrypted our enemies codes from the captured facility. We have successful identified the whereabouts of a number of their fleets - we should use this tactical information to press our advantage.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope
  - Set country flag *"war_target_2"*
  - Remember this globally as target *"war_target_2_saved"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Military Ship**
    - **Set Timed Ship Flag:**
      - Flag: War Target Ship1
      - `days = 500`
    - Remember this globally as target *"war_target_ship1_saved"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Military Ship**
    - **Set Timed Ship Flag:**
      - Flag: War Target Ship2
      - `days = 500`
    - Remember this globally as target *"war_target_ship2_saved"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Military Ship**
    - **Set Timed Ship Flag:**
      - Flag: War Target Ship3
      - `days = 500`
    - Remember this globally as target *"war_target_ship3_saved"*

## Options (1)

1. Lock onto the targets.

## Option 1 of 1: Lock onto the targets.

Button text key: `STH_war.3.a`

### Effects

- **Create a point of interest:**
  - Id: Sth War Scanned Ships 1
  - Name: Starship Target 1
  - Desc: Our military has selected this vessel as a target.
  - Event Chain: War Planetary Invasion Chain
  - Location: Event Target:War Target Ship1 Saved
- **Create a point of interest:**
  - Id: Sth War Scanned Ships 2
  - Name: Starship Target 2
  - Desc: Our military has selected this vessel as a target.
  - Event Chain: War Planetary Invasion Chain
  - Location: Event Target:War Target Ship2 Saved
- **Create a point of interest:**
  - Id: Sth War Scanned Ships 3
  - Name: Starship Target 3
  - Desc: Our military has selected this vessel as a target.
  - Event Chain: War Planetary Invasion Chain
  - Location: Event Target:War Target Ship3 Saved
- ***Behind the scenes:***
  - Trigger event [STH_war.4](https://www.stnewhorizons.org/ai/events/STH_war.4.md) after 500 days
- Colossal Fixed Energy Reward: **yes**

### Triggers events

- [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`)

## Triggered By (1)

Events that fire this event:

- [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`) - via option 1 "OK."

## Triggers (1)

Events this event fires:

- [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`)
- depth 1: [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`) <- **this event**
- depth 2: [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_planetary_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_groundBattle1`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (3):** [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`), [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`), [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md)

## Flags set by this event

`war_target_2`, `war_target_ship1`, `war_target_ship2`, `war_target_ship3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

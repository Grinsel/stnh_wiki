# Defector located, send the fleet

- **Type:** Event
- **ID:** `STH_war.42`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.42](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector located, send the fleet (text key `STH_war.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTOSEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTOSEra.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] we have confirmed the location of the defector. They are on a small vessel orbiting \[sth_war_defector_location.GetName\], deep within the heart of \[war_country_defector.GetName\] space. We must prepare a ship and crew to travel into hostile territory and retrieve the target. This sounds like an ideal mission for our Flagship, but it will be dangerous, we should consider sending backup.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_defector_hero"* (360 days)
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship"* is set
    - The leader exists
  - **Set Timed Fleet Flag:**
    - Flag: On Rescue Misson Defector
    - `days = 200`
  - Remember this as target *"defector_event_ship"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as The previous scope
  - Set leader flag *"sth_war_hero_leader_defector"*
  - Remember this as target *"fleet_leader_defector"*
- **Random Galaxy Planet:**
  - **Where:**
    - **The owner:**
      - Country flag *"sth_war_defector_country"* is set
    - Is not occupied
    - Is not the capital
  - Set planet flag *"sth_war_defector_location"* (400 days)
  - Remember this globally as target *"sth_war_defector_location"*

## Options (1)

1. Send the flagship.

## Option 1 of 1: Send the flagship.

Button text key: `STH_war.42.a`

### Effects

- **Enable special project:**
  - Name: Defector Mission
  - Location: Event Target:Sth War Defector Location
  - Owner: Root
- **Target "defector event ship":**
  - **The leader:**
    - Gain trait: **Rescue Mission**
  - Set leader flag *"sth_war_ship_defector_leader"*
  - Remember this as target *"sth_war_ship_defector_leader"*

### Flags set

`sth_war_ship_defector_leader`

## Triggered By (1)

Events that fire this event:

- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`) - via option 1 "Send the Flagship."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`)
- depth 3: [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.42.md) (`STH_war.42`) <- **this event**

## Flags set by this event

`on_rescue_misson_defector`, `sth_war_defector_hero`, `sth_war_defector_location`, `sth_war_hero_leader_defector`, `sth_war_ship_defector_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

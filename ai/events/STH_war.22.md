# Federation Flagship Ready to Respond

- **Type:** Event
- **ID:** `STH_war.22`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.22](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Federation Flagship Ready to Respond (text key `STH_war.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTNG` ([image](https://www.stnewhorizons.org/pictures/starfleetTNG+Era.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our flagship \[rescue_ship.GetName\] stands ready to respond, gather up all available escorts and prepare to depart for enemy territory, this will be a dangerous mission and our enemy would no doubt love to strike a blow against us by destroying our Flagship.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any owned fleet where:**
  - Fleet flag *"flag_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship"* is set
    - The leader exists
  - **Set Timed Fleet Flag:**
    - Flag: On Rescue Misson
    - `days = 100`
  - Remember this as target *"rescue_ship"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as The previous scope
  - Set leader flag *"tagged"*
  - Remember this as target *"fleet_leader"*

## Options (1)

1. Make it so.

## Option 1 of 1: Make it so.

Button text key: `STH_war.22.a`

## Triggered By (1)

Events that fire this event:

- [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`) - via option 1 "Send Rescue.", option 2 "Send Rescue."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`)
- depth 3: [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`)
- depth 4: [Federation Flagship Ready to Respond](https://www.stnewhorizons.org/ai/events/STH_war.22.md) (`STH_war.22`) <- **this event**

## Flags set by this event

`on_rescue_misson`, `tagged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

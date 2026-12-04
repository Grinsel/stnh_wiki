# Missing Ship Found

- **Type:** Event
- **ID:** `STH_war.11`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.11](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Missing Ship Found (text key `STH_war.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_unidentified_ship` ([image](https://www.stnewhorizons.org/pictures/unidentified_ship.webp))
- **Source file:** `STH_war_events.txt`

## Description

It looks like the vessel was shot down in the opening days of the conflict against \[war_country_enemy.GetName\] though the crew managed to get to the escape pods. The crew are now stranded on \[war_country_target_planet_2.GetName\]. It won't be long before our enemies detect them.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"sth_war_crashed_ship_ongoing"* is set
  - Country flag *"sth_war_crashed_ship_completed"* is set
  - Country flag *"sth_war_crashed_starship_reject"* is set
- **For any owned leader where:**
  - Is Medical Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_crashed_ship_ongoing"*
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope -> The owner
  - Remember this as target *"war_country_enemy"*
  - Set country flag *"war_country_enemy"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is not a colony
      - Is not the capital
    - **The planet:**
      - Set Carrier Flag: Sth War Crashed Ship Planet
    - Remember this globally as target *"war_country_target_planet_2"*
- **Create Ambient Object:**
  - Type: Ship Debris
  - Location: Event Target:War Country Target Planet 2
- **Last Created Ambient Object:**
  - Remember this as target *"sth_war_crashed_starship"*
  - Set Ambient Object Flag: Sth War Crashed Starship

## Options (2)

1. Send Rescue.
2. It is too risky.

## Option 1 of 2: Send Rescue.

Button text key: `STH_war.11.a`

### Shows if

The option is only shown if:

- Target "war country target planet 2" exists

### Effects

- **Enable special project:**
  - Name: Rescue Mission
  - Location: Event Target:War Country Target Planet 2
  - Owner: Root

## Option 2 of 2: It is too risky.

Button text key: `STH_expedition.50.b`

### Effects

- Apply modifier **"Abandoned Crew"** for 360 days
- Set country flag *"sth_war_crashed_starship_reject"* (90 days)

### Flags set

`sth_war_crashed_starship_reject`

## Triggered By (1)

Events that fire this event:

- [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`) - via option 2 "Send a Doctor."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`)
- depth 3: [Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.11.md) (`STH_war.11`) <- **this event**

## Flags set by this event

`sth_war_crashed_ship_ongoing`, `sth_war_crashed_starship`, `sth_war_crashed_starship_reject`, `war_country_enemy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

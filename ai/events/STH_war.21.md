# War Mission: Missing Ship Found

- **Type:** Event
- **ID:** `STH_war.21`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.21](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** War Mission: Missing Ship Found (text key `STH_war.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_glennDestroyed` ([image](https://www.stnewhorizons.org/pictures/glennDestroyed.webp))
- **Source file:** `STH_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_crashed_ship_ongoing"*
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope
  - Set country flag *"war_country_enemy"*
  - Remember this as target *"war_country_enemy"*
  - **Pick a random owned planet:**
    - **Where:**
      - **The owner:**
        - Country flag *"war_country_enemy"* is set
      - Is not a colony
      - Is not the capital
    - **The planet:**
      - Set Carrier Flag: Sth War Hero Crashed Ship Planet
    - Remember this globally as target *"war_country_target_planet_4"*
- **Create Ambient Object:**
  - Type: Ship Debris
  - Location: Event Target:War Country Target Planet 4
- **Last Created Ambient Object:**
  - Remember this as target *"sth_war_crashed_starship"*
  - Set Ambient Object Flag: Sth War Crashed Starship
- **Random Galaxy Planet:**
  - **Where:**
    - **The owner:**
      - Country flag *"war_country_enemy"* is set
    - Is a colony
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Sth War Hero Crashed Ship Planet 1
  - Remember this globally as target *"war_country_target_planet_5"*
- **Create Ambient Object:**
  - Type: Ship Debris
  - Location: Event Target:War Country Target Planet 5
- **Last Created Ambient Object:**
  - Remember this as target *"sth_war_crashed_starship_2"*
  - Set Ambient Object Flag: Sth War Crashed Starship 2

## Options (3)

1. Send Rescue.
2. Send Rescue.
3. It is too risky.

## Option 1 of 3: Send Rescue.

Button text key: `STH_war.11.a`

### Shows if

The option is only shown if:

- Target "war country target planet 4" exists

### Effects

- **Enable special project:**
  - Name: Rescue Mission
  - Location: Event Target:War Country Target Planet 4
  - Owner: Root
- ***Behind the scenes:***
  - Trigger event [STH_war.22](https://www.stnewhorizons.org/ai/events/STH_war.22.md)
- Destroy Ambient Object: Event Target:Sth War Crashed Starship 2

### Triggers events

- [Federation Flagship Ready to Respond](https://www.stnewhorizons.org/ai/events/STH_war.22.md) (`STH_war.22`)

## Option 2 of 3: Send Rescue.

Button text key: `STH_war.11.a`

### Shows if

The option is only shown if:

- Target "war country target planet 5" exists
- **Not:** Target "war country target planet 4" exists

### Effects

- **Enable special project:**
  - Name: Rescue Mission
  - Location: Event Target:War Country Target Planet 5
  - Owner: Root
- ***Behind the scenes:***
  - Trigger event [STH_war.22](https://www.stnewhorizons.org/ai/events/STH_war.22.md)

### Triggers events

- [Federation Flagship Ready to Respond](https://www.stnewhorizons.org/ai/events/STH_war.22.md) (`STH_war.22`)

## Option 3 of 3: It is too risky.

Button text key: `STH_expedition.50.b`

### Effects

- Apply modifier **"Abandoned Crew"** for 360 days
- Set country flag *"sth_war_crashed_starship_reject"* (90 days)

### Flags set

`sth_war_crashed_starship_reject`

## Triggered By (1)

Events that fire this event:

- [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`) - via option 1 "Send the Flagship."

## Triggers (1)

Events this event fires:

- [Federation Flagship Ready to Respond](https://www.stnewhorizons.org/ai/events/STH_war.22.md) (`STH_war.22`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`)
- depth 3: [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`) <- **this event**

## Flags set by this event

`sth_war_crashed_ship_ongoing`, `sth_war_crashed_starship`, `sth_war_crashed_starship_2`, `sth_war_crashed_starship_reject`, `war_country_enemy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

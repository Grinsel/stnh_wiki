# Inbound Transmission from Enemy station

- **Type:** Event
- **ID:** `STH_war.40`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.40](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Inbound Transmission from Enemy station (text key `STH_war.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle2` ([image](https://www.stnewhorizons.org/pictures/spaceBattle2.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have received a coded transmission from within enemy space. One of their top scientists claim they want to defect to us, they claim to have top military information, but they will only give it to us once we have extracted them.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"sth_war_defector_abandoned"* is set
  - Country flag *"sth_war_defector_ongoing"* is set
  - Country flag *"sth_war_defector_completed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_defector_ongoing"*
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope
  - Set country flag *"sth_war_defector_country"* (600 days)
  - Remember this globally as target *"war_country_defector"*
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Species: Owner Species
    - **The species:**
      - Remember this globally as target *"defector_species"*

## Options (3)

1. Send the Flagship.
2. Send an extraction team.
3. It is not worth the risk.

## Option 1 of 3: Send the Flagship.

Button text key: `STH_war.10.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Heroic Leader: **yes**

### Effects

- Trigger event [STH_war.42](https://www.stnewhorizons.org/ai/events/STH_war.42.md) after 3 days

### Triggers events

- [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.42.md) (`STH_war.42`)

## Option 2 of 3: Send an extraction team.

Button text key: `STH_war.40.a`

### Effects

- Trigger event [STH_war.43](https://www.stnewhorizons.org/ai/events/STH_war.43.md) after 3 days

### Triggers events

- [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.43.md) (`STH_war.43`)

## Option 3 of 3: It is not worth the risk.

Button text key: `STH_war.40.b`

### Effects

- Trigger event [STH_war.41](https://www.stnewhorizons.org/ai/events/STH_war.41.md) after 4 days

### Triggers events

- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.41.md) (`STH_war.41`)

## Triggered By (1)

Events that fire this event:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.41.md) (`STH_war.41`) - from option 3
- [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.42.md) (`STH_war.42`) - from option 1
- [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.43.md) (`STH_war.43`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`) <- **this event**

## Flags set by this event

`sth_war_defector_country`, `sth_war_defector_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

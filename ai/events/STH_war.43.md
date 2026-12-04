# Defector located, send the fleet

- **Type:** Event
- **ID:** `STH_war.43`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.43](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector located, send the fleet (text key `STH_war.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTOSEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTOSEra.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] we have confirmed the location of the defector. They are on a small vessel orbiting \[sth_war_defector_location.GetName\], deep within the heart of \[war_country_defector.GetName\] space. We must prepare a ship and crew to travel into hostile territory and retrieve the target. This sounds like an ideal mission for our Flagship, but it will be dangerous, so we shouldn't let them travel without support.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - **The owner:**
      - Country flag *"sth_war_defector_country"* is set
    - Is not occupied
    - Is not the capital
  - Set planet flag *"sth_war_defector_location"* (400 days)
  - Remember this globally as target *"sth_war_defector_location"*

## Options (1)

1. Send the team.

## Option 1 of 1: Send the team.

Button text key: `STH_war.43.a`

### Effects

- **Enable special project:**
  - Name: Defector Mission
  - Location: Event Target:Sth War Defector Location
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`) - via option 2 "Send an extraction team."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`)
- depth 3: [Defector located, send the fleet](https://www.stnewhorizons.org/ai/events/STH_war.43.md) (`STH_war.43`) <- **this event**

## Flags set by this event

`sth_war_defector_location`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

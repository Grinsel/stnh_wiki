# Starbase destroyed!

- **Type:** Event
- **ID:** `STH_control.10`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.10](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Starbase destroyed! (text key `STH_control.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_sabotaged_ship` ([image](https://www.stnewhorizons.org/pictures/sabotaged_ship.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

We have received a distress call from from one of our Starbases before it was lost with all hands.

The last message received suggested they were experiencing severe computer malfunctions before we lost all contact.

At the moment we are unsure what could have caused this, but we must investigate further.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ai_starbase_sabotaged"*
- **Pick a random owned planet:**
  - **Where:**
    - **The controller:**
      - Is the same as The root scope
    - Is not the capital
  - Remember this as target *"ai_starbase_destroyed"*
  - **The planet:**
    - Set Carrier Flag: Ai Attacked Starbase
  - **The star system:**
    - **Starbase:**
      - **The fleet:**
        - Destroy Fleet: This
- **Create Ambient Object:**
  - Type: Alien Probe Debris
  - Location: Event Target:Ai Starbase Destroyed
  - **Entity Offset:**
    - `min = 10`
    - `max = 20`
  - **Entity Offset Height:**
    - `min = 10`
    - `max = 15`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: AiStationDebris
  - Remember this globally as target *"aiStationDebris"*

## Options (1)

1. Send a team.

## Option 1 of 1: Send a team.

Button text key: `STH_control.10.a`

**Tooltip:** *The Starbase over \[space_port_hijacked_planet.GetName\] has been hijacked by the Contingency and destroyed.* (key `spaceport_hijacked`)

### Effects

- **Enable special project:**
  - Name: Investigate lost Starbase
  - Owner: Root
  - Location: Event Target:AiStationDebris

## Triggered By (1)

Events that fire this event:

- [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md)
- depth 1: [Starbase destroyed!](https://www.stnewhorizons.org/ai/events/STH_control.10.md) (`STH_control.10`) <- **this event**
- depth 1: [Hostile ships detected and not responding to hails](https://www.stnewhorizons.org/ai/events/STH_control.11.md) (`STH_control.11`)
- depth 1: [Explosion detected!](https://www.stnewhorizons.org/ai/events/STH_control.13.md) (`STH_control.13`)

## Flags set by this event

`ai_starbase_sabotaged`, `aiStationDebris`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

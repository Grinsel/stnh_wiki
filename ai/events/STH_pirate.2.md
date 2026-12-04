# SOS call received

- **Type:** Event
- **ID:** `STH_pirate.2`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.2](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** SOS call received (text key `STH_pirate.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `event_target:gorn_target_system`
- **Picture:** `sth_GFX_evt_derelict_ship` ([image](https://www.stnewhorizons.org/pictures/derelict_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

We have received an SOS call from \[gorn_target_ship.GetName\], the last transmission we received was the following.

We are under attac... from an unidentified shi..p. They did not respond to our hails.. hissing... snarling... please send help immediately.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is not an Assimilator
- Is Infester: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gorn_target_ship"* is set
  - Remember this as target *"gorn_target_ship"*
  - **The star system:**
    - Remember this as target *"gorn_target_system"*

## Options (1)

1. Send a rescue fleet.

## Option 1 of 1: Send a rescue fleet.

Button text key: `STH_pirate.2.a`

### Effects

- **Enable special project:**
  - Name: Investigate distress call
  - Location: Event Target:Gorn Target System

## Triggered By (1)

Events that fire this event:

- [`STH_pirate.1`](https://www.stnewhorizons.org/ai/events/STH_pirate.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_pirate.1`](https://www.stnewhorizons.org/ai/events/STH_pirate.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.1`](https://www.stnewhorizons.org/ai/events/STH_pirate.1.md)
- depth 1: [SOS call received](https://www.stnewhorizons.org/ai/events/STH_pirate.2.md) (`STH_pirate.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

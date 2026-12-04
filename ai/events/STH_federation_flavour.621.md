# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.621`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.621](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.621)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.621.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_captainPicardDay1` ([image](https://www.stnewhorizons.org/pictures/captainPicardDay1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Following the success of the previous \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] Day celebration, the crew of the \[Root.GetFleetName\] have decided to continue the tradition into this year once again.

## Trigger Conditions

The event can only fire if:

- **The root scope:**
  - Ship flag *"captain_day_ship"* is set
- **The leader:**
  - Leader flag *"captain_day_leader"* is set

## Options (2)

1. Proceed.
2. It is time for this tradition to come to an end.

## Option 1 of 2: Proceed.

Button text key: `STH_federation_flavour.621.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: at least 25

### Effects

- **The owner:**
  - Gain Energy Credits -25
- **The leader:**
  - +100 Add Experience
- ***Behind the scenes:***
  - Trigger event [STH_federation_flavour.621](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) after 360 days

### Triggers events

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`)

## Option 2 of 2: It is time for this tradition to come to an end.

Button text key: `STH_federation_flavour.621.b`

## Triggered By (2)

Events that fire this event:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md) (`STH_federation_flavour.620`) - via option 1 "A role model."
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`) - via option 1 "Proceed."

## Triggers (1)

Events this event fires:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md) (`STH_federation_flavour.620`)
- depth 2: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

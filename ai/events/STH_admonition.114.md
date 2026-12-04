# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.114`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.114](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The first wave of transports have been built over \[romulan_nova_rescue_planet.GetName\] and whilst the design and quality of the work is of a high standard, progress has been slow and the volume of work is building up. The project leads are complaining that there is just to much work for the teams to complete in too short a time and even if we devote all our resources to this operation the odds of completing the work in time are low.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_rescue_raising_fleet"*
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +20 Distance
    - +0 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 1

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_admonition.117](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) after 3 days

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) - via option 2 "Begin the Operation."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`) <- **this event**

## Flags set by this event

`romulan_nova_rescue_raising_fleet`, `sth_rescue_transport_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

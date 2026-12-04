# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.116`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.116](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our next checkpoint review has been completed and thanks to the hard work by \[admonition_scientist.GetName\] and their team we are on course to produce the biggest fleet produced in the history of \[romulan_nova_rescue_country.GetName\]. Our thoughts should start to turn towards preparing the fleet for inspection by the Admiral in charge of leading this undertaking.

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
    - +10 Distance
    - +180 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 7
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +11 Distance
    - +180 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 8
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +12 Distance
    - +180 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 9
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +15 Distance
    - +180 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 10
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +20 Distance
    - +180 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 11

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_admonition.119](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md) after 10 days (random delay up to 5 days)

### Triggers events

- [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)
- depth 7: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)
- depth 8: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`) <- **this event**

## Flags set by this event

`romulan_nova_rescue_raising_fleet`, `sth_rescue_transport_10`, `sth_rescue_transport_11`, `sth_rescue_transport_7`, `sth_rescue_transport_8`, `sth_rescue_transport_9`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.115`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.115](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The new Synthetic workforce have managed to quadruple the production rates at our \[romulan_nova_rescue_planet.GetName\] facilities. The Synthetic units are able to work longer and faster than their biological counterparts, we should now be back on track to ensure that we can deliver the full fleet of ships ahead of the deadlines provided by the taskforce.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_rescue_raising_fleet"*
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +5 Distance
    - +90 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 2
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +6 Distance
    - +90 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 3
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +7 Distance
    - +90 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 4
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +8 Distance
    - +90 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 5
- **Create Ambient Object:**
  - Type: Rescue Transport
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +9 Distance
    - +90 Angle
  - Set Ambient Object Flag: Sth Rescue Transport 6

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_admonition.116](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) after 30 days (random delay up to 5 days)

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`) - via option 1 "Set the androids to work.", option 2 "Understood."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)
- depth 7: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`) <- **this event**

## Flags set by this event

`romulan_nova_rescue_raising_fleet`, `sth_rescue_transport_2`, `sth_rescue_transport_3`, `sth_rescue_transport_4`, `sth_rescue_transport_5`, `sth_rescue_transport_6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

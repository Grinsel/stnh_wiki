# \[trade_route_planet.GetName\] Envoy killed

- **Type:** Event
- **ID:** `STH_situation.44`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.44](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** \[trade_route_planet.GetName\] Envoy killed (text key `STH_situation.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Hails from \[trade_route_planet.GetName\] are reporting concerning news, it appears that the warnings given were accurate and the peace envoy destined for the Gamma Quadrant was attacked and destroyed by unknown forces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
    - The leader exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Trade Route Planet
    - Remember this as target *"trade_route_planet"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **yes**

## Options (1)

1. We should have protected them.

## Option 1 of 1: We should have protected them.

Button text key: `STH_situation.44.a`

### Effects

- **The owner:**
  - Gain Trained Officers -315
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Trade Route Planet
    - **The planet:**
      - Remove planet flag *"trade_route_planet"*

## Triggered By (1)

Events that fire this event:

- [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`) - via option 2 "We cannot spare the ships."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`)
- depth 1: [\[trade_route_planet.GetName\] Attacked](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) (`STH_situation.43`)
- depth 1: [\[trade_route_planet.GetName\] Envoy killed](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) (`STH_situation.44`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

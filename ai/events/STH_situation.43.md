# \[trade_route_planet.GetName\] Attacked

- **Type:** Event
- **ID:** `STH_situation.43`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.43](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** \[trade_route_planet.GetName\] Attacked (text key `STH_situation.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Our failure to support \[trade_route_planet.GetName\] has resulted in leaving the colony open to attack and whilst we have no evidence it was a targetted attack by either the Jem'Hadar or a Changeling infiltration squad we do know that the damage is extensive and we have lost some of the trust from our colonists.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
  - Remember this as target *"trade_route_planet"*

## Options (1)

1. A terrible mistake.

## Option 1 of 1: A terrible mistake.

Button text key: `STH_situation.43.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Trade Route Planet
  - Remember this as target *"trade_route_planet"*
  - +45 Add Planet Devastation
  - Apply modifier **"This Planet Burns"** for 200 days

## Triggered By (1)

Events that fire this event:

- [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`) - via option 2 "We cannot spare the ships."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`)
- depth 1: [\[trade_route_planet.GetName\] Attacked](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) (`STH_situation.43`) <- **this event**
- depth 1: [\[trade_route_planet.GetName\] Envoy killed](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) (`STH_situation.44`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

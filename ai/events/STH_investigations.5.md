# Nebula Investigation

- **Type:** Event
- **ID:** `STH_investigations.5`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.5](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Nebula Investigation (text key `STH_investigations.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

Following weeks of investigations \[investigating_ship_leader.GetName\] and the \[investigating_ship.GetName\] have completed their cataloguing and investigation into their assigned nebula.

The investigation was interesting and wielded a number of rare materials that \[investigating_ship_leader.GetName\] was able to collect. The research they will bring back to the \[Root.GetName\] will have the scientists back on \[Root.capital_scope.GetName\] interested for months on end.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"investigating_ship"*
- **The leader:**
  - Remember this as target *"investigating_ship_leader"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_investigations.5.a`

### Effects

- **The leader:**
  - +250 Add Experience
- **The owner:**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = 50`
  - **Randomly choose one of:**
    - **10:**
      - Large Fixed Deuterium Reward: **yes**
    - **10:**
      - Huge Fixed Boronite Reward: **yes**
    - **10:**
      - Huge Fixed Time Crystal Reward: **yes**
    - **10:**
      - Huge Fixed Tallonian Reward: **yes**
    - **10:**
      - Huge Fixed Trellium Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) (`STH_investigations.4`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) (`STH_investigations.5`) <- **this event**
- depth 1: [Ambush in the Nebula](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) (`STH_investigations.6`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) (`STH_investigations.7`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

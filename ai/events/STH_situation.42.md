# Concerns from Colony \[trade_route_planet.GetName\]

- **Type:** Event
- **ID:** `STH_situation.42`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.42](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.42)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Concerns from Colony \[trade_route_planet.GetName\] (text key `STH_situation.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

We have received intel from one of our trading outposts in the Gamma Quadrant that one of our envoy transports is due to be attacked by forces aligned to the Dominion, we are requesting aid from Starfleet to ensure that they can complete their mission safely.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - The leader exists
    - **The leader:**
      - Remember this as target *"member_leader"*
    - **The planet:**
      - Set Carrier Flag: Trade Route Planet
    - Remember this as target *"trade_route_planet"*

## Options (2)

1. We shall provide assitance.
2. We cannot spare the ships.

## Option 1 of 2: We shall provide assitance.

Button text key: `STH_situation.42.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Target "member leader":**
    - +100 Add Experience
  - **The owner:**
    - **Enable special project:**
      - Name: Sure up Trade Routes
      - Location: Event Target:Trade Route Planet

## Option 2 of 2: We cannot spare the ships.

Button text key: `STH_situation.42.b`

### Effects

- -10 Add Situation Progress
- **The owner:**
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **60:**
        - Trigger event [STH_situation.43](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) after 30 days (random delay up to 5 days)
      - **10:**
        - Trigger event [STH_situation.44](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) after 30 days (random delay up to 5 days)
      - **0:**

### Triggers events

- [\[trade_route_planet.GetName\] Attacked](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) (`STH_situation.43`)
- [\[trade_route_planet.GetName\] Envoy killed](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) (`STH_situation.44`)

## Triggers (2)

Events this event fires:

- [\[trade_route_planet.GetName\] Attacked](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) (`STH_situation.43`) - from option 2
- [\[trade_route_planet.GetName\] Envoy killed](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) (`STH_situation.44`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Concerns from Colony \[trade_route_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_situation.42.md) (`STH_situation.42`) <- **this event**
- depth 1: [\[trade_route_planet.GetName\] Attacked](https://www.stnewhorizons.org/ai/events/STH_situation.43.md) (`STH_situation.43`)
- depth 1: [\[trade_route_planet.GetName\] Envoy killed](https://www.stnewhorizons.org/ai/events/STH_situation.44.md) (`STH_situation.44`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

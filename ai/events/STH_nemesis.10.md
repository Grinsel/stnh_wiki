# Reman forces destroyed

- **Type:** Event
- **ID:** `STH_nemesis.10`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.10](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman forces destroyed (text key `STH_nemesis.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

The Romulan military was far too powerful for the small band of attack ships that the Remans were able to produce and they were quickly overwhelmed and destroyed. With the destruction of their small rebellion the Reman's returned to the shadows and dark tunnels within the near endless mines on Remus, defeated but unrepentant in their quest to emerge from under the wings of the Romulan raptor.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"reman_uprising_country_1"* is set
- **The source (3rd level):**
  - Fleet flag *"reman_rebel_fleet_1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_nemesis.10- Reman Rebels 1 Destroyed"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"reman_uprising_country_1"* is set
  - Destroy country: yes

## Options (1)

1. Peace returned to the Empire.

## Option 1 of 1: Peace returned to the Empire.

Button text key: `STH_nemesis.10.a`

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [STH_nemesis.11](https://www.stnewhorizons.org/ai/events/STH_nemesis.11.md) after 2 days

### Triggers events

- [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.11.md) (`STH_nemesis.11`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.11.md) (`STH_nemesis.11`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.10.md) (`STH_nemesis.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.10.md) (`STH_nemesis.10`) <- **this event**
- depth 1: [Reman forces destroyed](https://www.stnewhorizons.org/ai/events/STH_nemesis.11.md) (`STH_nemesis.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

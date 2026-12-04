# Smuggler Ring Found

- **Type:** Event
- **ID:** `STH_galactic_features.3104`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3104](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3104)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Smuggler Ring Found (text key `STH_galactic_features.3104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

On closer investigation our teams have uncovered a smuggler ring on \[mugato_world_planet.GetName\] right under our noses! The ground team successfully manage to disrupt the operation, however the ring leader manages to escape to their ship and in an attempt to flee the planet runs into \[mugato_ship.GetName\] waiting in orbit.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"mugato_leader"*
- Remember this as target *"mugato_ship"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*

## Options (1)

1. Tractor beam, lowest tractor factor!

## Option 1 of 1: Tractor beam, lowest tractor factor!

Button text key: `STH_galactic_features.3104.a`

### Effects

- **The leader:**
  - +80 Add Experience
- **The owner:**
  - Gain Unity +50, Influence +150
- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_galactic_features.3106](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) after 2 days
  - **30:**
    - Trigger event [STH_galactic_features.3105](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) after 2 days

### Triggers events

- [Smugglers Captured](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) (`STH_galactic_features.3105`)
- [Reinforcements arrive for the Smugglers](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) (`STH_galactic_features.3106`)

## Triggers (2)

Events this event fires:

- [Smugglers Captured](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) (`STH_galactic_features.3105`) - from option 1
- [Reinforcements arrive for the Smugglers](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) (`STH_galactic_features.3106`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`) <- **this event**
- depth 1: [Smugglers Captured](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) (`STH_galactic_features.3105`)
- depth 1: [Reinforcements arrive for the Smugglers](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) (`STH_galactic_features.3106`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

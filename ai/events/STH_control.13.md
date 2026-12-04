# Explosion detected!

- **Type:** Event
- **ID:** `STH_control.13`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.13](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Explosion detected! (text key `STH_control.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Local rescue and incident services are reporting that there has been an explosion at one of the public forums with the loss of life.

All we know at the moment is that planetary engineers were installing a new security initiative.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Is Hero Ship: **no**
    - Ship class is **Military Ship**
  - Destroy Ship: This

## Options (1)

1. Prepare an investigation.

## Option 1 of 1: Prepare an investigation.

Button text key: `STH_control.13.a`

### Effects

- **Enable special project:**
  - Name: Investigate strange computer readings
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered By (1)

Events that fire this event:

- [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md)
- depth 1: [Starbase destroyed!](https://www.stnewhorizons.org/ai/events/STH_control.10.md) (`STH_control.10`)
- depth 1: [Hostile ships detected and not responding to hails](https://www.stnewhorizons.org/ai/events/STH_control.11.md) (`STH_control.11`)
- depth 1: [Explosion detected!](https://www.stnewhorizons.org/ai/events/STH_control.13.md) (`STH_control.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

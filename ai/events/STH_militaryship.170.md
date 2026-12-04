# Distress call received

- **Type:** Event
- **ID:** `STH_militaryship.170`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.170](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Distress call received (text key `STH_militaryship.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

We are receiving a priority one distress call from one of our ships the \[ship_in_distress.GetName\] they report that they are adrift with life support, engines and shields failing. The message broke up before we could find out more information on their situation, but it looks like they are in a dangerous predicament. We must send aid before it is too late.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Science Ship** OR Ship class is **Military Ship**
    - **The fleet:**
      - The leader exists
      - **The leader:**
        - Is Hero: **no**
  - Remember this as target *"ship_in_distress"*
  - Set ship flag *"ship_in_distress"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ship_in_distress"* is set
  - Repair Ship: **yes**
  - +80 Reduce Hp Percent
  - Set Disabled: **yes**
  - **The fleet:**
    - Set Event Locked: **yes**

## Options (1)

1. Send rescue.

## Option 1 of 1: Send rescue.

Button text key: `STH_militaryship.170.a`

### Effects

- **Enable special project:**
  - Name: Distress call from Ship
  - Location: Event Target:Ship In Distress
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [Distress call received](https://www.stnewhorizons.org/ai/events/STH_militaryship.170.md) (`STH_militaryship.170`) <- **this event**

## Flags set by this event

`ship_in_distress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

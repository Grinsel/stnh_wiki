# Flagship 3-Year Mission Year 1: First Contact

- **Type:** Event
- **ID:** `STH_expedition_4.434`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.434](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.434)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: First Contact (text key `STH_expedition.434.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Every first contact is a unique experience and full of challenges. The Captain and contact specialist arrive in the meeting room waiting for their hosts to join. Doors at the far end of the room open and a team of well presented aliens walk into the room.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Let the talks begin.

## Option 1 of 1: Let the talks begin.

Button text key: `STH_expedition.434.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_expedition_4.435](https://www.stnewhorizons.org/ai/events/STH_expedition_4.435.md) after 20 days (random delay up to 10 days)
    - **70:**
      - Trigger event [STH_expedition_4.436](https://www.stnewhorizons.org/ai/events/STH_expedition_4.436.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.435.md) (`STH_expedition_4.435`)
- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.436.md) (`STH_expedition_4.436`)

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`) - via option 2 "We do not have time for this."

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.435.md) (`STH_expedition_4.435`) - from option 1
- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.436.md) (`STH_expedition_4.436`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`)
- depth 8: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

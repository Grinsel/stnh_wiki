# Flagship 3-Year Mission Year 1: First Contact

- **Type:** Event
- **ID:** `STH_expedition_4.433`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.433](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.433)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: First Contact (text key `STH_expedition.433.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

One of the key responsibilities of any Captain of a Federation ship is to represent us in vital first contact missions. The crew have been tasked with making first contact with a new species.

The captain decides it is time to dust off their dress uniform and prepare to make a good impression to see what this new species have to offer.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Send our diplomats.
2. We do not have time for this.

## Option 1 of 2: Send our diplomats.

Button text key: `STH_expedition.433.a`

### Effects

- Trigger event [STH_expedition_4.415](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)

## Option 2 of 2: We do not have time for this.

Button text key: `STH_expedition.433.b`

### Effects

- Trigger event [STH_expedition_4.434](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`)

## Triggers (2)

Events this event fires:

- [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) - from option 1
- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`) - from option 2

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

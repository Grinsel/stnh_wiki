# Lost Relic of the Empire

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.7`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Lost Relic of the Empire (text key `STH_MirrorUniverse_tng_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

On my travels to return home, I have come across rumors, stories, and tales of lost relics of the old Empire, a ship of incredible power that could give us the edge and act as a rallying cry to all loyal Terrans. Let me find this ship and let us rebuild the Empire together... stronger and more deadly than ever.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Terran Ship Search Location
  - Remember this as target *"search_location"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"terran_hero_of_old"* is set
  - Remember this as target *"terran_hero_of_old"*

## Options (2)

1. Bring me this ship.
2. Bring me this ship.

## Option 1 of 2: Bring me this ship.

Button text key: `STH_MirrorUniverse_tng_event.7.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Relic of a Fallen Empire
  - Location: Event Target:Search Location

## Option 2 of 2: Bring me this ship.

Button text key: `STH_MirrorUniverse_tng_event.7.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_MirrorUniverse_tng_event.8](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) after 30 days (random delay up to 7 days)
  - **50:**
    - Trigger event [STH_MirrorUniverse_tng_event.9](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.9.md) after 30 days (random delay up to 7 days)

### Triggers events

- [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`)
- [The Vengeance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.9.md) (`STH_MirrorUniverse_tng_event.9`)

## Triggered By (4)

Events that fire this event:

- [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`) - via option 1 "Welcome Back."
- [Admiral Harriman!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.4.md) (`STH_MirrorUniverse_tng_event.4`) - via option 1 "Welcome Back."
- [Admiral Pike!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.5.md) (`STH_MirrorUniverse_tng_event.5`) - via option 1 "Welcome Back."
- [Captain Killy?](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.6.md) (`STH_MirrorUniverse_tng_event.6`) - via option 1 "Welcome Back."

## Triggers (2)

Events this event fires:

- [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`) - from option 2
- [The Vengeance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.9.md) (`STH_MirrorUniverse_tng_event.9`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

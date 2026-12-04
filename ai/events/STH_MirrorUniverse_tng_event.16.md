# Message from Earth

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.16`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.16](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Message from Earth (text key `STH_MirrorUniverse_tng_event.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Your reign of freedom and peace has come to an end, The Terran Empire has returned and we lay claim on all worlds that once belonged to us, return to the Empire peaceful or taste the full force of our torpedoes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"terran_ruler"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"terran_ruler"*

## Options (2)

1. Surrender.
2. We will fight.

## Option 1 of 2: Surrender.

Button text key: `STH_MirrorUniverse_tng_event.16.a`

### Effects

- **For every owned fleet:**
  - Transfer ownership to: Target "terran empire"
- **For every owned planet:**
  - Transfer ownership to: Target "terran empire"
- **For every owned leader:**
  - Transfer ownership to: Target "terran empire"

## Option 2 of 2: We will fight.

Button text key: `STH_MirrorUniverse_tng_event.16.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - Trigger event [STH_MirrorUniverse_tng_event.17](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.17.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Hope Prevails](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.17.md) (`STH_MirrorUniverse_tng_event.17`)

## Triggered By (1)

Events that fire this event:

- [Long Live the Empire!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) (`STH_MirrorUniverse_tng_event.15`) - via option 1 "Long Live the Empire!"

## Triggers (1)

Events this event fires:

- [Hope Prevails](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.17.md) (`STH_MirrorUniverse_tng_event.17`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)
- depth 8: [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`)
- depth 9: [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)
- depth 10: [Long Live the Empire!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) (`STH_MirrorUniverse_tng_event.15`)
- depth 11: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.16.md) (`STH_MirrorUniverse_tng_event.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

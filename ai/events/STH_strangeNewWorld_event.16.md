# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.16`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.16](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.16)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld4` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld4.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

The Science officer and the unaffected Security officer spend the next several days sending medical tricorder telemetry to the \[Root.GetFleetName\] in orbit. As the affected continue to descend into madness and violence, the Science officer orders their sedation. Medical supplies run low, and eventually the stun setting on their weapons is the only option available.

The crew on the \[Root.GetFleetName\] surmise that a cure might be found by investigating the local animal life, in particular a large insect that appears connected with the flower producing the pollen affecting the crew. The Science and Security officers both begin to search for a specimen to capture. Coming across a nest of the creatures, they attempt to place a containment net around it. This enrages several of the nearby insects which sting the pair several times before being fought off with weapons fire.

Both quickly begin to weaken, as the poison in the insects' stings spread through them. They fall to the ground in pain and after several agonising minutes both die from complete organ failure.

The pollen affected crew begin to wake from their sedation, but several have already begun to fall ill. Without further data from the surface the medical team on the \[Root.GetFleetName\] are unable to progress in the development of the cure, and after several days all on the surface are dead.

\[From.GetName\] is recorded as notionally habitable, but requiring significant study before colonisation can begin.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_strangeNewWorld_event.16.a`

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.9.md) (`STH_strangeNewWorld_event.9`) - via option 2 "It's too risky."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) (`STH_strangeNewWorld_event.3`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) (`STH_strangeNewWorld_event.6`)
- depth 3: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.9.md) (`STH_strangeNewWorld_event.9`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.16.md) (`STH_strangeNewWorld_event.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

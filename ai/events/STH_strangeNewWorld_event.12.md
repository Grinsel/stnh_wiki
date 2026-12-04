# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.12`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.12](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld4` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld4.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

The second team soon lands nearby and establishes a clean research space. As the affected continue to descend into madness and violence, Captain \[Root.GetLeaderName\] orders their sedation.

Several days pass and the condition of the sedated crew starts to worsen, several developing high fevers that the medics believe may soon turn fatal.

A breakthrough occurs when Captain \[Root.GetLeaderName\] captures one of the large flying insects that appear connected with the flowers producing the madness inducing pollen, though not without being stung by it. The sting carried a powerful poison and soon the Captain suffers complete organ failure, dying painfully.

On dissection of the captured insect, the medical team are able to identify a number of proteins which have the effect of suppressing the psychotropic effect of the pollen.

A cure is quickly synthesised and distributed to the affected crew, and after several days all make a complete recovery.

\[From.GetName\] is recorded as notionally habitable, but the requirement to constantly inoculate against the pollen makes the planet a poor target for colonisation.

The survey and medical teams oversee the burial of Captain \[Root.GetLeaderName\].

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_strangeNewWorld_event.12.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **Kill leader:**
  - Class: Scientist
  - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`) - via option 1 "Send the team."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`)
- depth 3: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.12.md) (`STH_strangeNewWorld_event.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

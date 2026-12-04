# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.8`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld1` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld1.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

The survey team exits the caves into a field made sodden from the storm. More and more of the team appear to be acting erratically and a number of physical altercations begin to break out.

Captain \[Root.GetLeaderName\] and a Security officer are the only two unaffected. Communications to the ship restored, the pair are able transmit medical tricorder telemetry for the crew on the \[Root.GetFleetName\] to analyse.

It's quickly apparent that the pollen discovered on landing has a contagious, psychotropic effect to which the Captain and Security officer are immune. Return via shuttle or transporter are both ruled out to prevent endangering the \[Root.GetFleetName\]. The possibility of sending a new team in biohazard gear to the surface to research a cure is assessed.

## Options (2)

1. Send the team.
2. It's too risky.

## Option 1 of 2: Send the team.

Button text key: `STH_strangeNewWorld_event.8.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_strangeNewWorld_event.10](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.10.md) after 2 days
    - **15:**
      - Trigger event [STH_strangeNewWorld_event.11](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.11.md) after 2 days
    - **15:**
      - Trigger event [STH_strangeNewWorld_event.12](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.12.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.10.md) (`STH_strangeNewWorld_event.10`)
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.11.md) (`STH_strangeNewWorld_event.11`)
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.12.md) (`STH_strangeNewWorld_event.12`)

## Option 2 of 2: It's too risky.

Button text key: `STH_strangeNewWorld_event.8.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.13](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.13.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.13.md) (`STH_strangeNewWorld_event.13`)

## Triggered By (2)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`) - via option 1 "Leave the caves."
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`) - via option 1 "Leave the caves."

## Triggers (4)

Events this event fires:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.10.md) (`STH_strangeNewWorld_event.10`) - from option 1
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.11.md) (`STH_strangeNewWorld_event.11`) - from option 1
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.12.md) (`STH_strangeNewWorld_event.12`) - from option 1
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.13.md) (`STH_strangeNewWorld_event.13`) - from option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`)
- depth 3: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

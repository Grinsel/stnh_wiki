# Of Transmissions Crushed

- **Type:** Event
- **ID:** `anomaly.3112`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3112](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3112)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Transmissions Crushed (text key `anomaly.3111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The monolith disassembles with surprising ease. Contrary to earlier assumptions, the tiny transmitter at its center energizes the mineral structure of the monolith, enabling the transmission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Not:** Has researched **Xenology**
  - **Then do:**
    - Set country flag *"tech1"*
  - **Otherwise:**
    - **If the following is true:**
      - **Not:** Has researched **Space Combat Doctrines**
    - **Then do:**
      - Set country flag *"tech2"*

## Options (3)

1. Interesting.
2. Interesting.
3. Old news, unfortunately.

## Option 1 of 3: Interesting.

Button text key: `anomaly.3112.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"tech1"* is set

### Effects

- **The owner:**
  - Add Research Option: Xenology

## Option 2 of 3: Interesting.

Button text key: `anomaly.3112.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"tech2"* is set

### Effects

- **The owner:**
  - Add Research Option: Space Combat Doctrines

## Option 3 of 3: Old news, unfortunately.

Button text key: `anomaly.3112.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Country flag *"tech1"* is set
    - Country flag *"tech2"* is set

## Triggered By (1)

Events that fire this event:

- [Of Transmissions Past](https://www.stnewhorizons.org/ai/events/anomaly.3110.md) (`anomaly.3110`) - via option 3 "Raze the monument, find the transmitter."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Of Transmissions Past](https://www.stnewhorizons.org/ai/events/anomaly.3110.md) (`anomaly.3110`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Of Transmissions Past](https://www.stnewhorizons.org/ai/events/anomaly.3110.md) (`anomaly.3110`)
- depth 1: [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3111.md) (`anomaly.3111`)
- depth 1: [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3112.md) (`anomaly.3112`) <- **this event**

## Flags set by this event

`tech1`, `tech2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

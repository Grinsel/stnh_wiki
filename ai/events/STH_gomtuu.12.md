# Incoming Message

- **Type:** Event
- **ID:** `STH_gomtuu.12`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.12](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Incoming Message (text key `STH_gomtuu.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:gomtuuSystem`
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Attention \[Root.GetSpeciesName\] vessel, I am \[gomtuu_pirate_leader.GetName\] and we claim this ship as our own. We have no quarrel with yourselves, but if you stand between us and our prize we will not hesitate to open fire. Leave now if you wish to leave with your pretty ship in one piece!

## Options (3)

1. No chance.
2. We concede, take Gomtuu.
3. We defend the injured.

## Option 1 of 3: No chance.

Button text key: `STH_gomtuu.12.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"sth_gomtuu_injured"* is set

### Effects

- Set country flag *"sth_gomtuu_defend"*
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.13](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) after 3 days

### Triggers events

- [The Pirates Attack](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) (`STH_gomtuu.13`)

### Flags set

`sth_gomtuu_defend`

## Option 2 of 3: We concede, take Gomtuu.

Button text key: `STH_gomtuu.12.b`

### Effects

- Set country flag *"sth_gomtuu_betrayed"*
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.24](https://www.stnewhorizons.org/ai/events/STH_gomtuu.24.md) after 3 days
- **Randomly choose one of:**
  - **50:**
    - Set country flag *"sth_gomtuu_health_50"*
  - **10:**
    - Trigger event [STH_gomtuu.25](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) after 360 days (random delay up to 20 days)
  - **15:**
    - Trigger event [STH_gomtuu.26](https://www.stnewhorizons.org/ai/events/STH_gomtuu.26.md) after 360 days (random delay up to 20 days)
  - **25:**

### Triggers events

- [Gomtuu under attack from Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.24.md) (`STH_gomtuu.24`)
- [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`)
- [Gomtuu worshipping Pirates?](https://www.stnewhorizons.org/ai/events/STH_gomtuu.26.md) (`STH_gomtuu.26`)

### Flags set

`sth_gomtuu_betrayed`, `sth_gomtuu_health_50`

## Option 3 of 3: We defend the injured.

Button text key: `STH_gomtuu.12.c`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_injured"* is set

### Effects

- Set country flag *"sth_gomtuu_defend"*
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.13](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) after 3 days

### Triggers events

- [The Pirates Attack](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) (`STH_gomtuu.13`)

### Flags set

`sth_gomtuu_defend`

## Triggered By (1)

Events that fire this event:

- [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`) - via option 1 "What could they want?"

## Triggers (4)

Events this event fires:

- [The Pirates Attack](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) (`STH_gomtuu.13`) - from option 1, option 3
- [Gomtuu under attack from Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.24.md) (`STH_gomtuu.24`) - from option 2
- [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`) - from option 2
- [Gomtuu worshipping Pirates?](https://www.stnewhorizons.org/ai/events/STH_gomtuu.26.md) (`STH_gomtuu.26`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)
- depth 3: [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)
- depth 4: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) <- **this event**

## Flags set by this event

`sth_gomtuu_betrayed`, `sth_gomtuu_defend`, `sth_gomtuu_health_50`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.1`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy1` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy1.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

After a day in orbit of \[From.From.GetName\] with no progress in locating the source of the unusual subspace readings, Captain \[Root.GetLeaderName\] prepares to give the order to move on to the \[Root.GetFleetName\]'s next survey target.

Moments later the ship's sensors detect a surge in subspace activity followed by the appearance of an alien ship off the port bow.

Hailing the vessel proves fruitless and after several minutes of silent confrontation the ship warps away.

## Options (3)

1. Attempt to follow the ship.
2. Wait for the ship to return.
3. Leave orbit, we don't want a confrontation.

## Option 1 of 3: Attempt to follow the ship.

Button text key: `STH_theSilentEnemy_event.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_theSilentEnemy_event.2](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.2.md) after 2 days
    - **80:**
      - Trigger event [STH_theSilentEnemy_event.3](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.2.md) (`STH_theSilentEnemy_event.2`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)

## Option 2 of 3: Wait for the ship to return.

Button text key: `STH_theSilentEnemy_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.4](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) after 2 days
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.5](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.5.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.5.md) (`STH_theSilentEnemy_event.5`)

## Option 3 of 3: Leave orbit, we don't want a confrontation.

Button text key: `STH_theSilentEnemy_event.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_theSilentEnemy_event.6](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.6.md) after 2 days
    - **10:**
      - Trigger event [STH_theSilentEnemy_event.7](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.6.md) (`STH_theSilentEnemy_event.6`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`)

## Triggers (6)

Events this event fires:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.2.md) (`STH_theSilentEnemy_event.2`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`) - from option 2
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.5.md) (`STH_theSilentEnemy_event.5`) - from option 2
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.6.md) (`STH_theSilentEnemy_event.6`) - from option 3
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`) - from option 3

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`) <- **this event**
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.2.md) (`STH_theSilentEnemy_event.2`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.5.md) (`STH_theSilentEnemy_event.5`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.6.md) (`STH_theSilentEnemy_event.6`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.11.md) (`STH_theSilentEnemy_event.11`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.12.md) (`STH_theSilentEnemy_event.12`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.8.md) (`STH_theSilentEnemy_event.8`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.9.md) (`STH_theSilentEnemy_event.9`)
- depth 3: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.13.md) (`STH_theSilentEnemy_event.13`)
- depth 3: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.14.md) (`STH_theSilentEnemy_event.14`)
- depth 3: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.15.md) (`STH_theSilentEnemy_event.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

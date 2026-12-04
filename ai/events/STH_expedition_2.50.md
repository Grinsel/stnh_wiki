# Three Year Mission 2: Rescue mission

- **Type:** Event
- **ID:** `STH_expedition_2.50`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.50](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Rescue mission (text key `STH_expedition.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

We have picked up a distress call from a freighter, it appears they are carrying a volatile substance, which has become unstable in transport.

The freighter captain reports that they will be unable to contain the imminent explosion. The explosion could cause severe damage to our ship, but without our help the freighter will be destroyed.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - Remember this as target *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remember this as target *"sth_expedition_ship_2"*

## Options (3)

1. Start the rescue.
2. It is too risky.
3. They do not deserve our help.

## Option 1 of 3: Start the rescue.

Button text key: `STH_expedition.50.a`

### Effects

- Trigger event [STH_expedition_2.51](https://www.stnewhorizons.org/ai/events/STH_expedition_2.51.md) after 3 days

### Triggers events

- [Three Year Mission 2: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.51.md) (`STH_expedition_2.51`)

## Option 2 of 3: It is too risky.

Button text key: `STH_expedition.50.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**
- Trigger event [STH_expedition_2.52](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) after 2 days

### Triggers events

- [Three Year Mission 2: Freighter destroyed](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) (`STH_expedition_2.52`)

## Option 3 of 3: They do not deserve our help.

Button text key: `STH_expedition.50.c`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Trigger event [STH_expedition_2.52](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) after 2 days

### Triggers events

- [Three Year Mission 2: Freighter destroyed](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) (`STH_expedition_2.52`)

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md) - via its own effects (not a specific option)
- [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) - via its own effects (not a specific option)
- [`STH_expedition_2.32`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.32.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 2: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.51.md) (`STH_expedition_2.51`) - from option 1
- [Three Year Mission 2: Freighter destroyed](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) (`STH_expedition_2.52`) - from option 2, option 3

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 5: [Three Year Mission 2: Rescue mission](https://www.stnewhorizons.org/ai/events/STH_expedition_2.50.md) (`STH_expedition_2.50`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.102`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.102](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `bajoran_room` ([image](https://www.stnewhorizons.org/pictures/bajoran_room.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

Greetings child, I am Kai \[From.GetName\]. I am told you wish to make a donation to the Faith?

I cannot tell you how much this gladdens me, the resources will be invaluable to our good works.

Come child, let us talk of the light we can bring into the world.

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Options (4)

1. Small Donation.
2. Moderate Donation.
3. Large Donation.
4. Back.

## Option 1 of 4: Small Donation.

Button text key: `STH_bajoran_mechanics.102.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 50
- Has Minerals: Amount: at least 50

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Medium Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - Set variable *"bajoranPiety"* = 5

## Option 2 of 4: Moderate Donation.

Button text key: `STH_bajoran_mechanics.102.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200
- Has Minerals: Amount: at least 200

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Large Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - Set variable *"bajoranPiety"* = 10

## Option 3 of 4: Large Donation.

Button text key: `STH_bajoran_mechanics.102.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 500
- Has Minerals: Amount: at least 500

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Huge Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - Set variable *"bajoranPiety"* = 15

## Option 4 of 4: Back.

Button text key: `STH_bajoran_mechanics.102.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.100](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md)

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)

## Triggered By (1)

Events that fire this event:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - via option 2 "Make a donation to the Faith."

## Triggers (1)

Events this event fires:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`) <- **this event**
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

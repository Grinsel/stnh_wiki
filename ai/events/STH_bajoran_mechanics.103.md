# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.103`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.103](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `bajoran_room` ([image](https://www.stnewhorizons.org/pictures/bajoran_room.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

Greetings child, I am Kai \[From.GetName\]. I am told you wish to dispatch an expedition to uncover an Orb of the Prophets? This is most gratifying to hear!

There are several possible locations in which an Orb may be found, where would you wish to begin?

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Kai**
  - Remember this as target *"bajoranKai"*

## Options (4)

1. Orb of Contemplation.
2. Orb of Prophecy and Change.
3. Orb of Time.
4. Back.

## Option 1 of 4: Orb of Contemplation.

Button text key: `STH_bajoran_mechanics.103.a`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Has Carrier Flag: Bajor
- Has Energy Credits: Amount: at least 250
- **None of these:**
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Gain Energy Credits -250
- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Bajor
    - Remember this as target *"bhavael_bajor"*
- **Enable special project:**
  - Name: Orb of the Prophets Expedition
  - Owner: Root
  - Location: Event Target:Bhavael Bajor

## Option 2 of 4: Orb of Prophecy and Change.

Button text key: `STH_bajoran_mechanics.103.b`

### Requires

The option can only be picked if:

- **For any system within borders where:**
  - Star flag *"bajoran_homeworld"* is set
- Has Energy Credits: Amount: at least 500
- **None of these:**
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Random System Within Border:**
    - **Where:**
      - Star flag *"bajoran_homeworld"* is set
    - **Random System Ambient Object:**
      - **Where:**
        - Has Ambient Object Flag: Denorios Belt
      - Remember this as target *"denorios_belt_object_target"*
    - **Create Ambient Object:**
      - Type: Denorios Belt Anomaly
      - Location: Event Target:Denorios Belt Object Target
    - **Last Created Ambient Object:**
      - Remember this globally as target *"denorios_belt_orb_site"*
      - Set Ambient Object Flag: Denorios Belt Orb Site
    - Destroy Ambient Object: Event Target:Denorios Belt Object Target
- **Enable special project:**
  - Name: Orb of the Prophets Expedition
  - Owner: Root
  - Location: Event Target:Denorios Belt Orb Site

### Flags set

`denorios_belt_orb_site`

## Option 3 of 4: Orb of Time.

Button text key: `STH_bajoran_mechanics.103.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000
- **None of these:**
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition
  - Has Special Project: Orb of the Prophets Expedition

### Effects

- **Response text:** Walk the path of the prophets, my child.
- Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **The capital planet -> The star system:**
    - **Closest System:**
      - +3 Min Steps
      - **Where:**
        - **Any System Planet:**
          - Planet class is **Class D (Geomorteus)** OR Planet class is **Class C (Geoinactive)**
      - **Random System Planet:**
        - **Where:**
          - Planet class is **Class D (Geomorteus)** OR Planet class is **Class C (Geoinactive)**
        - Remember this globally as target *"out_system_planet"*
- **Enable special project:**
  - Name: Orb of the Prophets Expedition
  - Owner: Root
  - Location: Event Target:Out System Planet

## Option 4 of 4: Back.

Button text key: `STH_bajoran_mechanics.103.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.100](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md)

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)

## Triggered By (1)

Events that fire this event:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - via option 3 "Request to consult an Orb."

## Triggers (1)

Events this event fires:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`) <- **this event**
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`)

## Flags set by this event

`denorios_belt_orb_site`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

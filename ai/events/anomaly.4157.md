# Cryopod Warrior

- **Type:** Event
- **ID:** `anomaly.4157`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4157](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4157)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Cryopod Warrior (text key `anomaly.4157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `from`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The container found on \[WarriorHomePlanet.GetName\] turned out to be a cryogenic device! The preserved alien within has awoken. She speaks using telepathic concepts:

"Why have you brought me back, captor? Is the war of my people over?"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The source:**
  - Remember this as target *"HomePlanet"*
  - **The owner:**
    - Remember this as target *"HomeCountry"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Cryo Pod Planet
  - Remember this as target *"WarriorHomePlanet"*
- **Create a new species:**
  - Name:
  - Class: Humanoid
  - Portrait:
  - Traits:
  - Homeworld: Event Target:WarriorHomePlanet
- **Last Created Species:**
  - Remember this as target *"AlienWarriorSpecies"*

## Options (3)

1. You are on \[HomePlanet.GetName\]. You are safe here.
2. Your home planet was ruined by the war, only you remain.
3. We salvaged what we could of your ruined homeworld.

## Option 1 of 3: You are on \[HomePlanet.GetName\]. You are safe here.

Button text key: `anomaly.4157.a`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic OR Has **Fanatic Spiritualist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic
- **None of these:**
  - Has **Fanatic Materialist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4158](https://www.stnewhorizons.org/ai/events/anomaly.4158.md)
  - Set country flag *"suspected_angels"*

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`)

### Flags set

`suspected_angels`

## Option 2 of 3: Your home planet was ruined by the war, only you remain.

Button text key: `anomaly.4157.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4158](https://www.stnewhorizons.org/ai/events/anomaly.4158.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`)

## Option 3 of 3: We salvaged what we could of your ruined homeworld.

Button text key: `anomaly.4157.c`

### Shows if

The option is only shown if:

- **Any one of:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Egalitarian** ethic
  - Has **Fanatic Materialist** ethic
- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Fanatic Pacifist** ethic
  - Has **Pacifist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4159](https://www.stnewhorizons.org/ai/events/anomaly.4159.md)
  - Set country flag *"suspected_assholes"*

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4159.md) (`anomaly.4159`)

### Flags set

`suspected_assholes`

## Triggers (3)

Events this event fires:

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`) - from option 1, option 2
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4159.md) (`anomaly.4159`) - from option 3
- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`) <- **this event**

## Flags set by this event

`suspected_angels`, `suspected_assholes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

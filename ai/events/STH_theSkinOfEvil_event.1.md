# Skin of Evil

- **Type:** Event
- **ID:** `STH_theSkinOfEvil_event.1`
- **Listed in:** [Events > STH_theSkinOfEvil_fail](https://www.stnewhorizons.org/ai/events/groups/sth-theskinofevil-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSkinOfEvil_fail` (faction: generic, category: anomaly, 13 events)
- **Title:** Skin of Evil (text key `STH_theSkinOfEvil_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSkinOfEvil4` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil4.webp))
- **Source file:** `STH_anomaly_theSkinOfEvil.txt`

## Description

Captain \[Root.GetLeaderName\] leads an away team to investigate the mysterious crash of the \[Root.GetFleetName\]'s shuttlecraft on \[From.GetName\], a promising colonisation candidate.

As the away team searches the crash site, a crewman discovers a strange black liquid which slowly reforms itself into the shape of a humanoid body.

It is blocking the way to the shuttlecraft crash site and the missing pilot.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Set Carrier Flag: SkinOfEvilPlanet@Root.Owner
- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (3)

1. We greet you in the name of the \[Root.Owner.GetName\]. Who are you?
2. Get out of our way, thing!
3. Who or what are you?

## Option 1 of 3: We greet you in the name of the \[Root.Owner.GetName\]. Who are you?

Button text key: `STH_theSkinOfEvil_event.1.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theSkinOfEvil_event.2](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`)

## Option 2 of 3: Get out of our way, thing!

Button text key: `STH_theSkinOfEvil_event.1.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Militarist** ethic OR Has **Militarist** ethic

### Effects

- ***Behind the scenes:***
  - **Kill leader:**
    - Class: Scientist
    - Show Notification: **no**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theSkinOfEvil_event.10](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md)
    - **50:**
      - **Modifier:**
        - `factor = 1.05`
        - **The owner:**
          - Has Transporters: **yes**
      - Trigger event [STH_theSkinOfEvil_event.11](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`)
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`)

## Option 3 of 3: Who or what are you?

Button text key: `STH_theSkinOfEvil_event.1.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theSkinOfEvil_event.3](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`)

## Triggers (4)

Events this event fires:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`) - from option 1
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`) - from option 3
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`) - from option 2
- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`) - from option 2

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`) <- **this event**
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.7.md) (`STH_theSkinOfEvil_event.7`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.8.md) (`STH_theSkinOfEvil_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

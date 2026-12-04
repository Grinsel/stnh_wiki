# The Servants of Sand

- **Type:** Event
- **ID:** `anomaly.4030`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4030](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4030)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Servants of Sand (text key `anomaly.4030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Under the dunes of \[From.GetName\] the science team has found a fleet of crashed fighters. Ancient, yet well preserved. They are abandoned, but the lights and engines seem to function. Why they crashed is a mystery. On the main ship bridge we found a fleet AI, capable of controlling the ships in battle. It is still active. As we approach a warning signal calls. It is programmed to activate when threatened by intruders!

A Special Project can be issued to try and salvage the AI before it goes haywire, or we could destroy it and avoid the risk.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"ai_admiral_found"*
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. Try and take control of the AI.
2. Destroy it before it tries anything.

## Option 1 of 2: Try and take control of the AI.

Button text key: `anomaly.4030.a`

### Effects

- **FROM:**
  - **Enable special project:**
    - Name: Warrior from Sand
    - Owner: Root
    - Location: This

## Option 2 of 2: Destroy it before it tries anything.

Button text key: `anomaly.4030.b`

**Tooltip:** *Destroys the AI. Adds the Crashed AI-Fleet modifier to \[From.GetName\]: +2* (key `anomaly.4030.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Crashed AI-Fleet"** for -1 days
    - Add deposit: **Ancient Wreckage**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [The Servants of Sand](https://www.stnewhorizons.org/ai/events/anomaly.4030.md) (`anomaly.4030`) <- **this event**

## Flags set by this event

`ai_admiral_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

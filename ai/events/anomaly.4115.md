# Lurking in the Dark

- **Type:** Event
- **ID:** `anomaly.4115`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4115](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4115)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Lurking in the Dark (text key `anomaly.4115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_interior_battle` ([image](https://www.stnewhorizons.org/pictures/interior_battle.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Catastrophe has struck the \[Root.GetName\]! After conducting their studies, with no interesting finds, the crew returned to the ship only to find it carrying a beast from the \[From.GetPlanetMoon\]!

The creature has already killed a crew member and is trying to claw itself through the walls to get to the others. They won't last long at this rate! A Special Project has been issued to save the ship.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

Catastrophe has struck the \[Root.GetName\]! After conducting their studies, with no interesting finds, the crew returned to the ship only to find it carrying an organic beast from the \[From.GetPlanetMoon\]!

The creature has already rendered one crew member unit inoperable, and is trying to claw itself through the walls to get to the others. They won't last long at this rate! A Special Project has been issued to save the ship.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.3](https://www.stnewhorizons.org/ai/events/story.3.md) after 30 days
- **The root scope:**
  - ***Behind the scenes:***
    - Set Disabled: **yes**
    - **The fleet:**
      - Set fleet flag *"monster_infested_ship"*

## Options (2)

1. Assemble a rescue force!
2. Leave them to their fate.

## Option 1 of 2: Assemble a rescue force!

Button text key: `anomaly.4115.a`

### Effects

- **Enable special project:**
  - Name: Alien Beast Onboard
  - Owner: Root
  - Location: Root

## Option 2 of 2: Leave them to their fate.

Button text key: `anomaly.4115.b`

**Tooltip:** *The \[Root.GetName\] is destroyed.* (key `anomaly.4115.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **Kill leader:**
      - Class: Scientist
      - Show Notification: **no**
    - Destroy Fleet: This

## Triggers (1)

Events this event fires:

- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [Lurking in the Dark](https://www.stnewhorizons.org/ai/events/anomaly.4115.md) (`anomaly.4115`) <- **this event**

## Flags set by this event

`monster_infested_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

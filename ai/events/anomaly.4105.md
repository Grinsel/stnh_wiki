# The Fumes Lie Thick

- **Type:** Event
- **ID:** `anomaly.4105`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4105](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4105)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Fumes Lie Thick (text key `anomaly.4105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_toxic` ([image](https://www.stnewhorizons.org/pictures/toxic_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The planet \[From.GetName\] is a toxic wasteland, but our scans unveil that it has not always been so. A now extinct civilization seems to have destroyed its home planet, via a heavy reliance on climate altering fuels and toxins.

On a remote hill, close to a major city, we have found a lone active facility. A robot assembly plant, desolated and surrounded by military vehicles, so deteriorated they break upon touch.

The facility is alien and mysterious, but could provide us with ample study material.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

The planet \[From.GetName\] is a toxic, corrosive wasteland, but our scans unveil that it has not always been so. A now extinct organic civilization seems to have destroyed its home planet, via a heavy reliance on climate altering fuels and toxins.

On a remote hill, close to a major city, we have found a lone active facility. A robot assembly plant, desolated and surrounded by military vehicles, so deteriorated they break upon touch.

The facility is alien and mysterious, but could provide us with ample study material.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Gain trait: **Expertise: Propulsion**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The source:**
  - Clear Deposits: **yes**

## Options (3)

1. Scrap it for materials.
2. A cautionary tale.
3. Organics are often short-sighted.

## Option 1 of 3: Scrap it for materials.

Button text key: `SCRAPIT`

**Tooltip:** *Adds the Fallen Robotic Society modifier to \[From.GetName\]: +6* (key `anomaly.4105.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"edict_renewable_energy"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Ancient Wreckage**
    - Apply modifier **"Robotic Remains"** for -1 days

## Option 2 of 3: A cautionary tale.

Button text key: `anomaly.4105.a`

**Tooltip:** *Gives access to the Improved Energy Initiative Empire Edict. Adds the Fallen Robotic Society modifier to \[From.GetName\]: +6* (key `anomaly.4105.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_renewable_energy"* is set
  - **Not:** Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_renewable_energy"*
  - **The source:**
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Ancient Wreckage**
    - Apply modifier **"Robotic Remains"** for -1 days

### Flags set

`edict_renewable_energy`

## Option 3 of 3: Organics are often short-sighted.

Button text key: `anomaly.4105.a.mach`

**Tooltip:** *Gives access to the Improved Energy Initiative Empire Edict. Adds the Fallen Robotic Society modifier to \[From.GetName\]: +6* (key `anomaly.4105.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_renewable_energy"* is set
  - Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_renewable_energy"*
  - **The source:**
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Ancient Wreckage**
    - Apply modifier **"Robotic Remains"** for -1 days

### Flags set

`edict_renewable_energy`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [The Fumes Lie Thick](https://www.stnewhorizons.org/ai/events/anomaly.4105.md) (`anomaly.4105`) <- **this event**

## Flags set by this event

`edict_renewable_energy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

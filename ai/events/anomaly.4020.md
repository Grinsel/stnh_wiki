# Leviathan Down

- **Type:** Event
- **ID:** `anomaly.4020`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4020](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4020)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Leviathan Down (text key `anomaly.4020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Science Officer \[Root.GetLeaderName\] has found the source of the odd mineral readings. \[From.GetName\] is a graveyard for gargantuan spaceships that have been resting there for millions of years. \[Root.GetLeaderName\] goes on and on in the debriefing about a "profound sadness that the rockets are too broken down for even careful examination to yield results."

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Has **Gestalt Consciousness** ethic
- **The leader:**
  - Has trait **Expertise: Propulsion**

## Description variant 2 of 3

We have discovered that the source of the odd mineral readings are the remains of an unconfirmed number of abnormally large, technologically advanced spaceships. Material decomposition indicates an age of approximately 2 380 669 years. The science unit on site attempted to reverse engineer the vessels' rockets but failed due to their heavily damaged state.

**Condition** (this text is used if):

- **The owner:**
  - Has **Gestalt Consciousness** ethic
- **The leader:**
  - Has trait **Expertise: Propulsion**

## Description variant 3 of 3

Thorough scans have revealed the cause of \[From.GetName\]'s odd metal composition. The \[From.GetPlanetMoon\] is the crash site of dozens of massive spaceships, larger than anything we could have ever imagined. Their construction dates back several million years.

**Condition** (this text is used if):

- **The leader:**
  - **Not:** Has trait **Expertise: Propulsion**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. At least the materials will be useful.
2. The materials will surely come in handy.

## Option 1 of 2: At least the materials will be useful.

Button text key: `anomaly.4020.b`

**Tooltip:** *Adds the Starship Graveyard modifier to \[From.GetName\]: +2* (key `anomaly.4020.a.tooltip`)

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Expertise: Propulsion**

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Starship Graveyard"** for -1 days
    - Add deposit: **Ancient Mine**
- **The owner:**
  - Pop Lcluster Event: **yes**

## Option 2 of 2: The materials will surely come in handy.

Button text key: `anomaly.4020.a`

**Tooltip:** *Adds the Starship Graveyard modifier to \[From.GetName\]: +2* (key `anomaly.4020.a.tooltip`)

### Shows if

The option is only shown if:

- **The leader:**
  - **Not:** Has trait **Expertise: Propulsion**

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Starship Graveyard"** for -1 days
    - Add deposit: **Ancient Mine**
  - **The owner:**
    - Pop Lcluster Event: **yes**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Leviathan Down](https://www.stnewhorizons.org/ai/events/anomaly.4020.md) (`anomaly.4020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

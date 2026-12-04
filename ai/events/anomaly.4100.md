# The Rulers of the Water Plains

- **Type:** Event
- **ID:** `anomaly.4100`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4100](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Rulers of the Water Plains (text key `anomaly.4100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_continental` ([image](https://www.stnewhorizons.org/pictures/continental_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

On \[From.GetName\], Science Officer \[Root.GetLeaderName\] has discovered a race of quadruped mammalians who appear very strong and physically resilient. They run across shallow plains of water, with lush plants reaching for their legs. The dark scales of the creatures are rock hard, and they are very skittish when approached.

It might be possible to domesticate the beasts and have them assist in potential future colonization of the planet. However, we might however happen across some interesting revelations by studying them first.

**Condition** (this text is used if):

- **The leader:**
  - **None of these:**
    - Has trait **Expertise: Statecraft**
    - Has trait **Expertise: Biology**

## Description variant 2 of 2

On \[From.GetName\], Science Officer \[Root.GetLeaderName\] has discovered a race of quadruped mammalians who appear very strong and physically resilient. They run across shallow plains of water, with lush plants reaching for their legs.

\[Root.GetLeaderName\] have been able to deduce that the animals have some sort of psionic ability, as changes in their demeanor indicates that they are able to intuitively sense our intentions.

It might be possible to domesticate the beasts and have them assist in potential future colonization of the planet. However, we might however happen across some interesting revelations by studying them first.

\[Root.GetLeaderName\] claims that the indigenous creatures seem to "respond negatively to thoughts that indicate any sort of threat."

**Condition** (this text is used if):

- **The leader:**
  - Has trait **Expertise: Statecraft** OR Has trait **Expertise: Biology**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.3](https://www.stnewhorizons.org/ai/events/story.3.md) after 30 days

## Options (3)

1. Study them to find out more.
2. Try to domesticate them right away.
3. Let them roam free.

## Option 1 of 3: Study them to find out more.

Button text key: `anomaly.4100.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has policy: *"interference_not_allowed"*

### Effects

- **Enable special project:**
  - Name: The Rulers of the Plains
  - Owner: Root
  - Location: From

## Option 2 of 3: Try to domesticate them right away.

Button text key: `anomaly.4100.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has policy: *"interference_not_allowed"*

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - Has **Fanatic Xenophobe** ethic OR Has **Fanatic Militarist** ethic OR Has **Fanatic Egalitarian** ethic OR Has **Xenophobe** ethic OR Has **Militarist** ethic
  - **Then do:**
    - **The owner:**
      - Trigger event [anomaly.4103](https://www.stnewhorizons.org/ai/events/anomaly.4103.md) after 14 days
  - **If the following is true:**
    - **The owner:**
      - **None of these:**
        - Has **Fanatic Xenophobe** ethic
        - Has **Fanatic Militarist** ethic
        - Has **Fanatic Egalitarian** ethic
        - Has **Xenophobe** ethic
        - Has **Militarist** ethic
  - **Then do:**
    - **The owner:**
      - Trigger event [anomaly.4104](https://www.stnewhorizons.org/ai/events/anomaly.4104.md) after 14 days

### Triggers events

- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4103.md) (`anomaly.4103`)
- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4104.md) (`anomaly.4104`)

## Option 3 of 3: Let them roam free.

Button text key: `anomaly.4100.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Has policy: *"interference_not_allowed"*

### Effects

- **The source:**
  - Apply modifier **"Odd Animal Life"** for 1000 days

## Triggers (3)

Events this event fires:

- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4103.md) (`anomaly.4103`) - from option 2
- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4104.md) (`anomaly.4104`) - from option 2
- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4100.md) (`anomaly.4100`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

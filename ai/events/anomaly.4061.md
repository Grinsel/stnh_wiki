# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4061`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4061](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4061)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have tried everything in order to find out how the ceramic pot ended up in a stellar orbit. Maybe we are all crazy? Maybe it does not even exist? Guess what? We tried calculating around those facts as well! We are done. There is nothing more we can do here.

The only plus side to this is that we had tons of time to spend on philosophical and economical questions, when we could not stomach to keep investigating that damned thing.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

We have tried everything in order to find out how the ceramic container ended up in a stellar orbit. Perhaps we are all malfunctioning? Perhaps it does not even exist? \<\<Error!\>\> We attempted to calculate around those facts as well. \<\<Error!\>\>

We are done. There is nothing more we can do here.

The one positive aspect of this investigation is that we had excessive amounts of time to spend on theoretical and economical questions, when we could not bear to keep investigating that illogical pot.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Options (2)

1. Why? Why!? WHY!?
2. My circuits hurt.

## Option 1 of 2: Why? Why!? WHY!?

Button text key: `anomaly.4061.a`

**Tooltip:** *Embrace the futility of life's questions.* (key `anomaly.4061.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 24`
    - `min = 150`
    - `max = 300`

## Option 2 of 2: My circuits hurt.

Button text key: `anomaly.4061.a.mach`

**Tooltip:** *Embrace the futility of existence.* (key `anomaly.4061.a.tooltip.mach`)

### Shows if

The option is only shown if:

- **The owner:**
  - Has authority type **Machine Intelligence**

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 24`
    - `min = 150`
    - `max = 300`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

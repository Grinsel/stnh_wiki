# \[DefiledCountry.GetName\]

- **Type:** Event
- **ID:** `anomaly.4017`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4017](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[DefiledCountry.GetName\] (text key `anomaly.4016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_expanseNorthStar1` ([image](https://www.stnewhorizons.org/pictures/northStar1.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

A couple of days have passed since we first made contact with the \[DefiledCountry.GetSpeciesNamePlural\], and now they are sending us a message:

"We know what you have done, \[Root.GetSpeciesNamePlural\]. The casket you desecrated was the final resting place of our first star traveler. We demand an apology!"

## Options (4)

1. We apologize for this transgression.
2. We will pray for the spirit of your ancestor.
3. It is merely a dead body.
4. We could not care less, alien scum!

## Option 1 of 4: We apologize for this transgression.

Button text key: `anomaly.4016.a`

**Tooltip:** *Your relationship will be affected.* (key `anomaly.4016.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - **Not:** Has **Fanatic Spiritualist** ethic

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Apply opinion modifier *"opinion_graverobber_1"* towards The root scope

## Option 2 of 4: We will pray for the spirit of your ancestor.

Button text key: `anomaly.4016.c.spirit`

**Tooltip:** *Your relationship will be affected.* (key `anomaly.4016.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - Has **Fanatic Spiritualist** ethic

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Apply opinion modifier *"opinion_graverobber_1"* towards The root scope

## Option 3 of 4: It is merely a dead body.

Button text key: `anomaly.4016.b`

**Tooltip:** *Your relationship will be affected.* (key `anomaly.4016.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Apply opinion modifier *"opinion_graverobber_2"* towards The root scope

## Option 4 of 4: We could not care less, alien scum!

Button text key: `anomaly.4016.d.phobe`

**Tooltip:** *Your relationship will be affected.* (key `anomaly.4016.tooltip`)

### Shows if

The option is only shown if:

- **The root scope:**
  - Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Apply opinion modifier *"opinion_graverobber_3"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`)
- depth 3: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4017.md) (`anomaly.4017`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

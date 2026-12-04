# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4166`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4166](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4166)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_small_space_battle` ([image](https://www.stnewhorizons.org/pictures/small_space_battle.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

It appears that the texts we found buried in the battlefield were more teachings written by "Telisa the Teller of Tales."

The documents are breakdowns of tactics, strategy and, most importantly, logistics in interstellar warfare. Being a strong spokesperson against war, Telisa still found this to be essential knowledge for steering into the future. "Even the most peaceful of people might be forced into a corner in their work for a better world."

**Condition** (this text is used if):

- Country flag *"masters_writings_politics_found"* is set OR Country flag *"masters_writings_philosophy_found"* is set OR Country flag *"masters_writings_diplomacy_found"* is set

## Description variant 2 of 2

Our language experts have been at it for weeks to try and translate the documents we found in the old battlefield. Today we finally have some results. We now know that the fallen warriors all followed the teachings of a philosopher called "Telisa the Teller of Tales."

The documents are breakdowns of tactics, strategy and, most importantly, logistics in interstellar warfare. Being a strong spokesperson against war, Telisa still found this to be essential knowledge for steering into the future. "Even the most peaceful of people might be forced into a corner in their work for a better world."

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"masters_writings_politics_found"* is set
  - Country flag *"masters_writings_philosophy_found"* is set
  - Country flag *"masters_writings_diplomacy_found"* is set

## Options (2)

1. Splendid!
2. Even the wise can go to war it seems.

## Option 1 of 2: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Gives access to the Master's Teachings: Warring States Empire Edict.* (key `anomaly.4166.a.tooltip`)

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic

### Effects

- ***Behind the scenes:***
  - Set country flag *"edict_masters_writings_war"*

### Flags set

`edict_masters_writings_war`

## Option 2 of 2: Even the wise can go to war it seems.

Button text key: `anomaly.4166.a`

**Tooltip:** *Gives access to the Master's Teachings: Warring States Empire Edict.* (key `anomaly.4166.a.tooltip`)

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic

### Effects

- ***Behind the scenes:***
  - Set country flag *"edict_masters_writings_war"*

### Flags set

`edict_masters_writings_war`

## Flags set by this event

`edict_masters_writings_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

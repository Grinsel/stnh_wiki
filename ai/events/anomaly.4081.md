# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4081`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4081](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4081)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Months of work have finally paid off! The sensor array on \[From.From.From.GetName\] is once again functioning and it appears to be able to give us a vastly improved sensor range of the nearby area. However, the array needs more energy and personnel to work, so a colony is needed in order to supply it with energy.

## Options (2)

1. Splendid!
2. Splendid!

## Option 1 of 2: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Adds the Superior Sensor Array modifier to \[From.From.From.GetName\].* (key `anomaly.4081.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"edict_super_sensors"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **The source's source:**
      - Apply modifier **"Superior Sensor Array"** for -1 days

## Option 2 of 2: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Gives access to the Extensive Sensor Searches Empire Edict. Adds the Superior Sensor Array modifier to \[From.From.From.GetName\].* (key `anomaly.4081.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_super_sensors"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_super_sensors"*
  - **The source:**
    - **The source's source:**
      - Apply modifier **"Superior Sensor Array"** for -1 days

### Flags set

`edict_super_sensors`

## Flags set by this event

`edict_super_sensors`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

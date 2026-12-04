# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4106`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4106](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4106)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_toxic` ([image](https://www.stnewhorizons.org/pictures/toxic_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The facility on \[From.From.From.GetName\] lights up as Science Officer \[Root.GetLeaderName\]'s plan finally comes to fruition.

The robots activate and immediately move with purpose. The crew of the \[From.GetName\] stare in shock, but warrantedly so, as the machines move out across the world, starting to cleanse the toxicity from it.

One could assume that the previous inhabitants were too wrapped up in conflict to save themselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The source (3rd level):**
    - Change Pc: Class M-O (Temperate)
    - Reset Planet: **yes**
    - Apply modifier **"Robotic Remains"** for -1 days
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Bomb Crater**
    - Add deposit: **City Ruins**

## Options (2)

1. Amazing.
2. Amazing.

## Option 1 of 2: Amazing.

Button text key: `AMAZING`

**Tooltip:** *The Planet Class of \[From.From.From.GetName\] changes to Continental. Adds the Fallen Robotic Society modifier to \[From.From.From.GetName\]: +3 Robotic Assembly Plant +1 Craters +2 City Ruins +3* (key `anomaly.4106.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"edict_renewable_energy"* is set

## Option 2 of 2: Amazing.

Button text key: `AMAZING`

**Tooltip:** *Gives access to the Improved Energy Initiative Empire Edict. The Planet Class of \[From.From.From.GetName\] changes to Continental. Adds the Fallen Robotic Society modifier to \[From.From.From.GetName\]: +3 Robotic Assembly Plant +1 Craters +2 City Ruins +3* (key `anomaly.4106.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_renewable_energy"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_renewable_energy"*

### Flags set

`edict_renewable_energy`

## Flags set by this event

`edict_renewable_energy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

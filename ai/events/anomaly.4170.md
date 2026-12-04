# Volatile Resources

- **Type:** Event
- **ID:** `anomaly.4170`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4170](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4170)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Volatile Resources (text key `anomaly.4170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_arid` ([image](https://www.stnewhorizons.org/pictures/arid_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Scans of the \[From.GetPlanetMoon\] has unveiled dense deposits of natural gases underneath the surface. The rich resource is extremely energy efficient and would greatly increase the energy output of our surface production.

The potential gain this would serve to us because heavily outweighs any damage that could be caused to the environment.

**Condition** (this text is used if):

- **The root scope:**
  - **The owner:**
    - Has **Materialist** ethic OR Has **Fanatic Materialist** ethic

## Description variant 2 of 2

Scans of the \[From.GetPlanetMoon\] has unveiled dense deposits of natural gases underneath the surface. The rich resource is extremely energy efficient and would greatly increase the energy output of our surface production.

However, using these resources would deplete them rather quickly, as the deposits are rare and small in size.

**Condition** (this text is used if):

- **The root scope:**
  - **The owner:**
    - **None of these:**
      - Has **Materialist** ethic
      - Has **Fanatic Materialist** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Rich Gas Deposits"** for -1 days
    - Add deposit: **Frozen Gas Lakes**
    - Add deposit: **Frozen Gas Lakes**
  - **The root scope:**
    - **The owner:**
      - Set country flag *"limited_modifier_gas_rich_planet"*

## Options (1)

1. Prepare to start digging!

## Option 1 of 1: Prepare to start digging!

Button text key: `anomaly.4170.a`

**Tooltip:** *Adds the Rich Gas Deposits modifier to \[From.GetName\]: +50%* (key `anomaly.4170.a.tooltip`)

## Flags set by this event

`limited_modifier_gas_rich_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

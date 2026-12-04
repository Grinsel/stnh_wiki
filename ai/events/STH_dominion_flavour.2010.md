# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2010`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2010](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The warship appears to have disintegrated on impact with the planet. No survivors have been located, and the Founder is presumed dead.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **yes**

## Description variant 2 of 2

The warship appears to have disintegrated on impact with the planet. No survivors have been located, and no technology remains to be recovered.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Hp Percentage: more than 0.16
- **Then do:**
  - **Randomly choose one of:**
    - **10:**
      - +5 Reduce Hp Percent
    - **10:**
      - +15 Reduce Hp Percent

## Options (2)

1. This is a disaster!
2. Unfortunate.

## Option 1 of 2: This is a disaster!

Button text key: `STH_dominion_flavour.2010.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **yes**

## Option 2 of 2: Unfortunate.

Button text key: `STH_dominion_flavour.2010.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

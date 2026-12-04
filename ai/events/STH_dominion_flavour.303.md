# Honoured Elder

- **Type:** Event
- **ID:** `STH_dominion_flavour.303`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.303](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Honoured Elder (text key `STH_dominion_flavour.303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

\[jemHadarElder.GetName\], one of our Jem'Hadar Firsts has reached the venerable age of twenty cycles. A veteran of many skirmishes and duels, the wealth of experience provided by the elder in the art of warfare and loyalty is substantial.

This Honoured Elder has proven \[jemHadarElder.GetHerHim\]self to be a master tactician known for never retreating, capable of commanding scores of vessels and defeating numerically superior forces. What shall we do with \[jemHadarElder.GetHerHim\]?

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**
- **Any Owned Pop Species:**
  - Species class is **Gene-Engineered**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:JemHadarSpecies
  - **Traits:**
    - Trait: Honoured Elder
    - Trait: Aggressive
  - +20 Set Age
  - +5 Skill
- **The newly created leader:**
  - Set Jem Hadar Name: **yes**
  - Set Gender: Male
  - Remember this as target *"jemHadarElder"*

## Options (2)

1. Make \[jemHadarElder.GetName\] an Admiral. Victory is Life.
2. Use \[jemHadarElder.GetName\] to train our naval forces.

## Option 1 of 2: Make \[jemHadarElder.GetName\] an Admiral. Victory is Life.

Button text key: `STH_dominion_flavour.303.a`

## Option 2 of 2: Use \[jemHadarElder.GetName\] to train our naval forces.

Button text key: `STH_dominion_flavour.303.b`

### Effects

- Small Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - **Target "jemHadarElder":**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

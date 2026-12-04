# Bankruptcy!

- **Type:** Event
- **ID:** `deficit.145`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.145](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.145)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Bankruptcy! (text key `BANKRUPTCY`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_planet_famine` ([image](https://www.stnewhorizons.org/pictures/planet_famine.webp))
- **Source file:** `situation_deficit_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our food debt has become terminal. Sharp cutbacks will be enforced, as we have no choice but to accept bankruptcy and default on our obligations.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire

## Description variant 2 of 2

Our food has run out. We simply cannot provide any sustenance to the drones and other entities that require it to function. Sharp cutbacks will be enforced, as we have no choice but to make large-scale reallocations to our resource distribution system.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - Gain Food +15000
  - Country Defaulted Effect: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

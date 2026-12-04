# Bankruptcy!

- **Type:** Event
- **ID:** `deficit.110`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.110](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.110)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Bankruptcy! (text key `BANKRUPTCY`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `situation_deficit_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have failed to stave off bankruptcy. Following months of energy shortages that have become terminal, we have had no choice but to default on our debts and make sharp cutbacks to our expenditures.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire

## Description variant 2 of 2

We have failed to rebalance our expenditures. Following months of energy shortages that have become terminal, we have had no choice but to enforce large-scale reallocations to our resource distribution systems.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - Gain Energy Credits +15000
  - Country Defaulted Effect: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

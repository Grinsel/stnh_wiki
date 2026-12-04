# Bankruptcy!

- **Type:** Event
- **ID:** `deficit.220`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.220](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.220)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Bankruptcy! (text key `BANKRUPTCY`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `situation_deficit_events.txt`

## Description

Our empire can no longer cope with the exotic gas shortages that have been disrupting our manufacturing processes. \[Owner.GetFinancialAdvisorAgencyCap\] has been forced to declare bankruptcy, allowing us to forfeit our debts. Sharp cutbacks will be enforced, so that we may slowly rebuild our resource stockpile.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - Gain Exotic Gases +1000
  - Country Defaulted Effect: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

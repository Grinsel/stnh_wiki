# Bankruptcy!

- **Type:** Event
- **ID:** `deficit.205`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.205](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.205)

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

The long-running shortage of volatile motes resulted in an empire-wide economic crash. Unable to repay our deficits, we were forced to declare bankruptcy and forfeit on our debts. \[Owner.GetFinancialAdvisorAgencyCap\] is drafting a new financial plan, enforcing harsh cutback to rebalance our budget.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire

## Description variant 2 of 2

The long-running shortage of volatile motes resulted in an empire-wide supply chain crash. It has become clear that we can no longer sustain our use of this material. \[Owner.GetFinancialAdvisorAgencyCap\] is drafting a new financial plan, enforcing harsh cutback to rebalance our budget.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - Gain Volatile Motes +1000
  - Country Defaulted Effect: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

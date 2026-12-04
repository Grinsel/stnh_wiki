# Report from the Tal Shiar

- **Type:** Event
- **ID:** `STH_klingon_story.2040`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2040](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Report from the Tal Shiar (text key `STH_klingon_story.2040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our operatives in the Tal Shiar have compiled a report on a secret unsanctioned mission deep into Klingon space. They obtained the planetary defence codes from a source within the Klingon government and were able to send a task force into the their space to attack the planet and secure critical research data from a hidden research outpost.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. Excellent work.

## Option 1 of 1: Excellent work.

Button text key: `STH_klingon_story.2040.a`

### Effects

- **The owner:**
  - Gain Physics Research +1000, Engineering Research +1000, Time Crystal +40

## Triggered By (1)

Events that fire this event:

- [Khitomer: Klingon research data found](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2022.md) (`STH_klingon_story.2022`) - via option 1 "Sell the data.", option 2 "Sell the data.", option 3 "Sell the data."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khitomer: Klingon research data found](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2022.md) (`STH_klingon_story.2022`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Klingon research data found](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2022.md) (`STH_klingon_story.2022`)
- depth 1: [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Khitomer: Klingon research data found

- **Type:** Event
- **ID:** `STH_klingon_story.2022`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2022](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Klingon research data found (text key `STH_klingon_story.2022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

We have managed to secure the data that the Tal Shiar was after, right underneath the Klingon's noses, plus we have managed to cover our tracks so the authorities have no clue that we have managed to complete the work started by the agents. Our contacts in the Romulan secret agency will be eager to hear from us and would pay a small future to obtain this data.

## Options (3)

1. Sell the data.
2. Sell the data.
3. Sell the data.

## Option 1 of 3: Sell the data.

Button text key: `STH_klingon_story.2022.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_outraged"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_klingon_story.2040](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) after 5 days

### Triggers events

- [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`)

## Option 2 of 3: Sell the data.

Button text key: `STH_klingon_story.2022.a`

### Effects

- Gain Energy Credits +500, Latinum +100
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_klingon_story.2040](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) after 5 days

### Triggers events

- [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`)

## Option 3 of 3: Sell the data.

Button text key: `STH_klingon_story.2022.a`

### Effects

- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_klingon_story.2040](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) after 5 days

### Triggers events

- [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`)

## Triggers (1)

Events this event fires:

- [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khitomer: Klingon research data found](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2022.md) (`STH_klingon_story.2022`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Klingon research data found](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2022.md) (`STH_klingon_story.2022`) <- **this event**
- depth 1: [Report from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2040.md) (`STH_klingon_story.2040`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

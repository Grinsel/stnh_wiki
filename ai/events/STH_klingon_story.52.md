# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.52`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.52)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSwordOfKahless8` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless8.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The forcefield proves easy to bypass and \[Root.GetLeaderName\] quickly gains access to the vault. Inside is a huge warehouse filled with statues, trinkets and other assorted artefacts, a large number of which are obviously Klingon in origin.

In the centre of the enormous room is a single table, and atop it is a Bat'leth, ancient and beautiful.

The Sword of Kahless!

\[Root.GetLeaderName\] lifts the blade and holds it in \[Root.Leader.GetHerHis\] hands, awed by its power. The expedition team are speechless for a moment, before raising their own blades in the air and roaring in cheer.

The expedition Combat Engineer begins to shout '\[Root.GetLeaderName\]! \[Root.GetLeaderName\]!', while the expedition Loremaster stares at \[Root.Leader.GetHerHim\] and returns with a cry of '\[Root.Owner.GetRulerName\]! \[Root.Owner.GetRulerName\]!'.

The expedition is clearly fractured, with those loyal to the \[Root.Owner.GetRulerTitle\] and those loyal to \[Root.GetLeaderName\]...

## Options (3)

1. \[rebelCountry1.GetName\] veQ! \[rebelCountry2.GetName\] Hu'tegh Ha'DlbaH!
2. For the House of \[Root.GetLeaderName\]!
3. For the good of the Empire!

## Option 1 of 3: \[rebelCountry1.GetName\] veQ! \[rebelCountry2.GetName\] Hu'tegh Ha'DlbaH!

Button text key: `STH_klingon_story.52.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_klingon_story.60](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) after 10 days
    - **25:**
      - Trigger event [STH_klingon_story.61](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) after 10 days
- **The owner:**
  - End event chain: *"sword_of_kahless_chain"*

### Triggers events

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`)
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`)

## Option 2 of 3: For the House of \[Root.GetLeaderName\]!

Button text key: `STH_klingon_story.52.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_klingon_story.62](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) after 10 days
    - **50:**
      - Trigger event [STH_klingon_story.63](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) after 10 days
- **The owner:**
  - End event chain: *"sword_of_kahless_chain"*

### Triggers events

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`)
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`)

## Option 3 of 3: For the good of the Empire!

Button text key: `STH_klingon_story.52.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **100:**
      - **The owner:**
        - Trigger event [STH_klingon_story.64](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) after 10 days
- **The owner:**
  - End event chain: *"sword_of_kahless_chain"*

### Triggers events

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`)

## Triggers (5)

Events this event fires:

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`) - from option 1
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`) - from option 1
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`) - from option 2
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`) - from option 2
- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`) - from option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`) <- **this event**
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.10.md) (`STH_klingon_story.10`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.31.md) (`STH_klingon_story.31`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.41.md) (`STH_klingon_story.41`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Syrrannite Protests

- **Type:** Event
- **ID:** `STH_vulcan_story.1021`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1021](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Syrrannite Protests (text key `STH_vulcan_story.1021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Protests have consumed most of \[Root.Capital.GetName\]'s cities, as those in favour and opposed to the Syrrannite movement clash. While violence has been avoided so far, it would not take much to tip either side over the edge.

## Options (3)

1. Surpress dissent.
2. Calm the situation.
3. Reveal the Kir'Shara.

## Option 1 of 3: Surpress dissent.

Button text key: `STH_vulcan_story.1021.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_vulcan_story.1022](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) after 7 days
    - **25:**
      - Trigger event [STH_vulcan_story.1021](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) after 7 days
    - **25:**
      - Trigger event [STH_vulcan_story.1024](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) after 7 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`)
- [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 2 of 3: Calm the situation.

Button text key: `STH_vulcan_story.1021.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_vulcan_story.1024](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) after 7 days
    - **50:**
      - Trigger event [STH_vulcan_story.1021](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) after 7 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`)
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 3 of 3: Reveal the Kir'Shara.

Button text key: `STH_vulcan_story.1021.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1026](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) after 7 days

### Triggers events

- [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`)

## Triggered By (2)

Events that fire this event:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) (`STH_vulcan_story.1020`) - via option 1 "Unfortunate."
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) - via option 1 "Surpress dissent.", option 2 "Calm the situation."

## Triggers (4)

Events this event fires:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) - from option 1, option 2
- [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`) - from option 1
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`) - from option 1, option 2
- [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`) - from option 3

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`)
- depth 7: [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- depth 8: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

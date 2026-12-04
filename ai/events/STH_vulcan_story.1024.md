# Civil Reconciliation

- **Type:** Event
- **ID:** `STH_vulcan_story.1024`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1024](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Civil Reconciliation (text key `STH_vulcan_story.1024.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

While positions were hardened by the recent protests, an effective civil information campaign has reduced tensions and offered the chance for calm to prevail on \[Root.Capital.GetName\].

While not embraced, the Syrrannites feel secure with the new tolerant attitude of the Council.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1024.a`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"syrrannite_crisis"*
  - **Every Relation:**
    - Trigger event [STH_vulcan_story.1025](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1025.md) after 3 days

### Triggers events

- [\[From.GetSpeciesName\] Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1025.md) (`STH_vulcan_story.1025`)

## Triggered By (3)

Events that fire this event:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) - via option 1 "Surpress dissent.", option 2 "Calm the situation."
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`) - via option 1 "Surpress Syrrannite dissent.", option 2 "Calm the situation."
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`) - via option 1 "Surpress Syrranite dissent.", option 2 "Calm the situation."

## Triggers (1)

Events this event fires:

- [\[From.GetSpeciesName\] Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1025.md) (`STH_vulcan_story.1025`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`)
- depth 7: [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

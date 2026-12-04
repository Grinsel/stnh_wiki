# Kir'Shara

- **Type:** Event
- **ID:** `STH_vulcan_story.1029`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1029](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1029)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Kir'Shara (text key `STH_vulcan_story.1029.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Breaking free from restraint, \[Root.GetRulerTitle\] \[Root.GetRulerName\] once again attempts to attack the Kir'Shara.

In the ensuing struggle however, \[Root.Leader.GetSheHe\] is killed by \[Root.Leader.GetHerHis\] own weapon.

As the Council requests time to consider what must be done next, \[FromFrom.GetName\] is returned to the care of the \[From.GetName\] embassy staff.

Most of the Council believe that the Kir'Shara must be immediately revealed to the public, however some argue it represents unwelcome instability.

## Options (3)

1. Surpress Syrrannite dissent.
2. Calm the situation.
3. Reveal the Kir'Shara.

## Option 1 of 3: Surpress Syrrannite dissent.

Button text key: `STH_vulcan_story.1029.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_vulcan_story.1022](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) after 3 days
    - **25:**
      - Trigger event [STH_vulcan_story.1024](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 2 of 3: Calm the situation.

Button text key: `STH_vulcan_story.1029.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1024](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 3 of 3: Reveal the Kir'Shara.

Button text key: `STH_vulcan_story.1029.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1026](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`

### Triggers events

- [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1017.md) (`STH_vulcan_story.1017`) - via option 2 "Hear the Syrrannites out."

## Triggers (3)

Events this event fires:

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
- depth 8: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

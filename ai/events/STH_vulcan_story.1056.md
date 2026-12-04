# Syrrannite Protests

- **Type:** Event
- **ID:** `STH_vulcan_story.1056`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1056](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1056)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Syrrannite Protests (text key `STH_vulcan_story.1056.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Despite ample security in the Council Chambers, the Syrranite leader himself, Syrran has infiltrated and taken hostage the Councillors present.

Presenting the Kir'Shara and the Syrrannites claims of innocence, many were awed by the presence of the artefact.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] reacted with uncharacteristic anger and attempted to destroy the artefact and kill Syrran in the process, but was \[Root.Leader.GetHerHim\]self killed in the struggle.

With his evidence presented, Syrran withdraws leaving the Kir'Shara to the Council to decide on how to proceed in the interests of the \[Root.GetSpeciesName\] people.

## Description variant 2 of 2

Despite ample security in the Council Chambers, the Syrranite known as T'Pau has infiltrated and taken hostage the Councillors present.

Presenting the Kir'Shara and the Syrrannites claims of innocence, many were awed by the presence of the artefact.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] reacted with uncharacteristic anger and attempted to destroy the artefact and kill T'Pau in the process, but was \[Root.Leader.GetHerHim\]self killed in the struggle.

With his evidence presented, T'Pau withdraws leaving the Kir'Shara to the Council to decide on how to proceed in the interests of the \[Root.GetSpeciesName\] people.

## Options (3)

1. Surpress Syrranite dissent.
2. Calm the situation.
3. Reveal the Kir'Shara.

## Option 1 of 3: Surpress Syrranite dissent.

Button text key: `STH_vulcan_story.1056.a`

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

- `factor = 33`

### Triggers events

- [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 2 of 3: Calm the situation.

Button text key: `STH_vulcan_story.1056.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1024](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 33`

### Triggers events

- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`)

## Option 3 of 3: Reveal the Kir'Shara.

Button text key: `STH_vulcan_story.1056.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1026](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 33`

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

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`) - from option 1
- [Civil Reconciliation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1024.md) (`STH_vulcan_story.1024`) - from option 1, option 2
- [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`) - from option 3

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1005`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1005](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_earthEmbassyBomb2` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb2.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

After several days analysing the rubble of the embassy building and questioning identified witnesses, \[FromFrom.GetName\] has concluded that the evidence does indeed point to the Syrrannites as the perpetrators of the bombing.

The evidence seems almost too strong, however. Several chemical traces which link to materials found in the Vulcan's Forge region of the planet, where the Syrrannites are known to keep a hidden commune, should have decayed within minutes of the blast and be barely detectable now.

## Options (2)

1. Continue the investigation.
2. Hand over to the Vulcan Authorities.

## Option 1 of 2: Continue the investigation.

Button text key: `STH_vulcan_story.1005.a`

### Effects

- **Target "embassyBombInvestigatorFleet":**
  - Set Event Locked: **yes**
- ***Behind the scenes:***
  - **The source's source:**
    - Exile leader as: embassyBombInvestigator
    - Gain trait: **Immortal temp**
  - Trigger event [STH_vulcan_story.1007](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) after 28 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)

## Option 2 of 2: Hand over to the Vulcan Authorities.

Button text key: `STH_vulcan_story.1005.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1006](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)

## Triggers (2)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`) - from option 2
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

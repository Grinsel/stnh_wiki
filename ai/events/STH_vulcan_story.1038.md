# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1038`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1038](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1038)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1038.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Despite receiving permission to dispatch a team to investigate the embassy bombing, the \[From.GetName\] has failed to do so. As such the \[Root.GetName\] is now in charge of the operation.

After several days analysing the rubble of the embassy building and questioning identified witnesses, investigators have concluded that the evidence does indeed point to the Syrrannites as the perpetrators of the bombing.

Some on the investigation team believe the evidence seems almost too strong, however.

Several chemical traces which link to materials found in the Vulcan's Forge region of the planet, where the Syrrannites are known to keep a hidden commune, should have decayed within minutes of the blast and be barely detectable now.

## Options (2)

1. Publicly blame Syrrannite movement.
2. Continue to investigate.

## Option 1 of 2: Publicly blame Syrrannite movement.

Button text key: `STH_vulcan_story.1038.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1051](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) after 4 days
  - Trigger event [STH_vulcan_story.1052](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) after 3 days

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)

## Option 2 of 2: Continue to investigate.

Button text key: `STH_vulcan_story.1038.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1061](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) after 4 days
  - Trigger event [STH_vulcan_story.1060](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) after 3 days

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`)
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) (`STH_vulcan_story.1061`)

## Triggers (4)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`) - from option 1
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`) - from option 2
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) (`STH_vulcan_story.1061`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1038.md) (`STH_vulcan_story.1038`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

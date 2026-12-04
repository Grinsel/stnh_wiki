# Doctrinal Crisis

- **Type:** Event
- **ID:** `STH_voth_story.1`
- **Listed in:** [Events > STH_voth_story](https://www.stnewhorizons.org/ai/events/groups/sth-voth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_voth_story` (faction: generic, category: story, 4 events)
- **Title:** Doctrinal Crisis (text key `STH_voth_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_story_events.txt`

## Description

Our first contact with the species known as 'Humans' has sent shockwaves through our scientific and religious communities. Their striking biological similarity to us has led some of our most brilliant minds to propose a radical new theory of evolution, one that challenges the very foundations of our sacred doctrines.

## Options (2)

1. Suppress this heresy! Our beliefs must be upheld.
2. A fascinating puzzle. We must investigate this further.

## Option 1 of 2: Suppress this heresy! Our beliefs must be upheld.

Button text key: `STH_voth_story.1.a`

### Effects

- Colossal Fixed Unity Reward: **yes**
- Apply modifier **"Suppress science"** for 3600 days

## Option 2 of 2: A fascinating puzzle. We must investigate this further.

Button text key: `STH_voth_story.1.b`

### Effects

- Huge Plus Fixed Physics Reward: **yes**
- Apply modifier **"Uneasiness in the society"** for 3600 days
- Trigger event [STH_voth_story.2](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) after 45 days (random delay up to 5 days)

### Triggers events

- [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`)

## Triggered By (1)

Events that fire this event:

- [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md)
- depth 1: [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`) <- **this event**
- depth 2: [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`)
- depth 3: [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

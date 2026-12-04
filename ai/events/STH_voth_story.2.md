# Clerical Edict

- **Type:** Event
- **ID:** `STH_voth_story.2`
- **Listed in:** [Events > STH_voth_story](https://www.stnewhorizons.org/ai/events/groups/sth-voth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_voth_story` (faction: generic, category: story, 4 events)
- **Title:** Clerical Edict (text key `STH_voth_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin_2` ([image](https://www.stnewhorizons.org/pictures/voth_origin_2.webp))
- **Source file:** `STH_voth_story_events.txt`

## Description

The Ministry of Doctrine has issued a stern edict, condemning the 'alternative evolution theory' as blasphemy. They demand an immediate cessation of all related research and a public reaffirmation of our traditional beliefs.

## Options (2)

1. We must obey. The stability of our society is paramount.
2. The truth cannot be dictated. We will continue the research in secret.

## Option 1 of 2: We must obey. The stability of our society is paramount.

Button text key: `STH_voth_story.2.a`

### Effects

- Apply modifier **"Clerical edict"** for 7200 days
- Apply modifier **"Clerical edict research slowdown"** for 7200 days

## Option 2 of 2: The truth cannot be dictated. We will continue the research in secret.

Button text key: `STH_voth_story.2.b`

### Effects

- Trigger event [STH_voth_story.3](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) after 40 days (random delay up to 5 days)

### Triggers events

- [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`)

## Triggered By (1)

Events that fire this event:

- [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`) - via option 2 "A fascinating puzzle. We must investigate this further."

## Triggers (1)

Events this event fires:

- [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md)
- depth 1: [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`)
- depth 2: [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`) <- **this event**
- depth 3: [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

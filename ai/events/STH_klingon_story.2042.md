# Potential new recruit

- **Type:** Event
- **ID:** `STH_klingon_story.2042`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2042](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Potential new recruit (text key `STH_klingon_story.2042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The young orphan calls himself Worf and he is eager to repay the debt in saving his life. He has asked that we sponsor his attendance at our military academy and has promised to server with honour. He would make a fine warrior in the KDF.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (2)

1. Sponsor the application.
2. Reject the application.

## Option 1 of 2: Sponsor the application.

Button text key: `STH_klingon_story.2041.a`

### Effects

- **The owner:**
  - Trigger event [STH_klingon_story.2044](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) after 2600 days (random delay up to 360 days)

### Triggers events

- [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`)

## Option 2 of 2: Reject the application.

Button text key: `STH_klingon_story.2041.b`

### Effects

- **The owner:**
  - Gain Energy Credits +50, Trained Officers +1

## Triggered By (1)

Events that fire this event:

- [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`) - via option 2 "The orphan's place is with his own kind."

## Triggers (1)

Events this event fires:

- [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`) <- **this event**
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2043.md) (`STH_klingon_story.2043`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

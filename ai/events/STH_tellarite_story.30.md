# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.30`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

The loss of the colAndor scrolls has wounded the pride of many citizens across the \[Root.GetName\]. Many feel disheartened by the apparent impotence of the government, with few willing to concede that the return of the scrolls was the correct choice.

## Options (2)

1. What choice was there?
2. We must convince our people.

## Option 1 of 2: What choice was there?

Button text key: `STH_tellarite_story.30.a`

### Effects

- Apply modifier **"colAndor Scrolls Lost"** for 3600 days

## Option 2 of 2: We must convince our people.

Button text key: `STH_tellarite_story.30.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 200

### Effects

- Gain Unity -200

## Triggered By (2)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`) - via option 4 "Very well, the scrolls will return to \[From.Capital.GetName\]."
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`) - via option 3 "Very well, the scrolls will return to \[From.Capital.GetName\]."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Ancient Contact

- **Type:** Event
- **ID:** `STH_cardassian_story.103`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.103](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.103)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Ancient Contact (text key `STH_cardassian_story.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_cardassian_archaeologist` ([image](https://www.stnewhorizons.org/pictures/cardassian_archaeologist.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

What seemed like a crash-site turned out to be nothing but a scanner malfunction. But it wasn't all in vain, as the digging revealed a previously unknown burial site of the First Hebitian civilisation!

The inner chambers of the vault contain a number of beautiful artifacts made of jevonite, a rare, breathtaking stone. These artifacts undoubtedly are a part of \[Root.Owner.GetSpeciesAdj\] heritage and will be of great scientific and cultural value.

Alternatively, they can be sold for a good price to a private collector.

## Options (2)

1. They belong in a museum.
2. Sell them to a private collector.

## Option 1 of 2: They belong in a museum.

Button text key: `STH_cardassian_story.103.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 12`
    - `min = 150`
    - `max = 1000`

## Option 2 of 2: Sell them to a private collector.

Button text key: `STH_cardassian_story.103.b`

### Effects

- **The owner:**
  - Huge Fixed Latinum Reward: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"no_lightship"*

### Flags set

`no_lightship`

## Flags set by this event

`no_lightship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

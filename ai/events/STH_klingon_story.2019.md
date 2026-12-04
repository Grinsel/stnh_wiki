# Khitomer: Aid delivered successfully

- **Type:** Event
- **ID:** `STH_klingon_story.2019`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2019](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2019)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Aid delivered successfully (text key `STH_klingon_story.2019.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Thanks to the dedication and tireless efforts by our teams we have managed to salvage a lot of the infrastructure on the surface and rescue a great many lives that would have otherwise perished. The colony should be back on its feet in relatively short order. One of our teams also found a small orphaned Klingon boy amongst the ruins, he has asked to stay with us and is seemingly quite attached to our way of life. What we have achieved here today should go along way to building bonds between our two worlds.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - -40 Add Planet Devastation

## Options (2)

1. He is welcome to join us.
2. The orphan's place is with his own kind.

## Option 1 of 2: He is welcome to join us.

Button text key: `STH_klingon_story.2019.a`

### Effects

- **Target "rescueCountry":**
  - Trigger event [STH_klingon_story.2041](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "rescueCountry"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"

### Triggers events

- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`)

## Option 2 of 2: The orphan's place is with his own kind.

Button text key: `STH_klingon_story.2019.b`

### Effects

- **Target "rescueCountry":**
  - Trigger event [STH_klingon_story.2042](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "rescueCountry"

### Triggers events

- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`)

## Triggers (2)

Events this event fires:

- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`) - from option 1
- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`) <- **this event**
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2043.md) (`STH_klingon_story.2043`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

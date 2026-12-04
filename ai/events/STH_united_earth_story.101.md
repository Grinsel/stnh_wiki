# \[From.GetName\]

- **Type:** Event
- **ID:** `STH_united_earth_story.101`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.101](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** \[From.GetName\] (text key `STH_united_earth_story.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseKumari2` ([image](https://www.stnewhorizons.org/pictures/expanseKumari2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] has concluded its role in the pink-skin's valiant struggle against the genocidal Xindi. The \[From.GetName\]'s captain and crew exceeded the purview of their mission by getting so heavily involved. The Imperial Guard has forgiven them; they acted out of honour and have proven worthy of the prestigious vessel.

The Imperial Guard hopes that the pink-skins will remember their assistance when dealing with them in the future.

**Condition** (this text is used if):

- **None of the following:**
  - **The source's source:**
    - Country flag *"xindi_crisis_complete_loss"* is set

## Description variant 2 of 2

The \[From.GetName\] has concluded its role in the pink-skin's valiant if ultimately futile struggle against the genocidal Xindi. The \[From.GetName\]'s captain and crew exceeded the purview of their mission by getting so heavily involved. The Imperial Guard has forgiven them; they acted out of honour and have proven worthy of the prestigious vessel.

**Condition** (this text is used if):

- **The source's source:**
  - Country flag *"xindi_crisis_complete_loss"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Target "IGS Kumari":**
  - **The fleet:**
    - Transfer ownership to: Root

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) (`STH_united_earth_story.100`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) (`STH_united_earth_story.101`) <- **this event**
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) (`STH_united_earth_story.102`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) (`STH_united_earth_story.103`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) (`STH_united_earth_story.104`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) (`STH_united_earth_story.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

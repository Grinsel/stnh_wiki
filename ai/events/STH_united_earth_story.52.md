# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.52`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseSeleya2` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Fully repaired, the Vulcan starship Seleya enters the Sol system. With orders to assist the \[Root.GetName\] against the Xindi weapon threat, the Seleya's arrival may tip the balance in the coming battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this globally as target *"xindiEarth"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"xindiVulcan"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.52.a`

### Effects

- Set country flag *"xindi_chain_vulcan_helped"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiVulcan"
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiEarth"

### Flags set

`xindi_chain_vulcan_helped`

## Triggered By (1)

Events that fire this event:

- [The Seleya](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.90.md) (`STH_united_earth_story.90`) - via option 1 "Allow the Seleya to depart."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Seleya](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.90.md) (`STH_united_earth_story.90`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Seleya](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.90.md) (`STH_united_earth_story.90`)
- depth 1: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.52.md) (`STH_united_earth_story.52`) <- **this event**

## Flags set by this event

`xindi_chain_vulcan_helped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

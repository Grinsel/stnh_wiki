# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.53`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.53](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKumari2` ([image](https://www.stnewhorizons.org/pictures/expanseKumari2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Fully repaired, the Andorian starship Kumari enters the Sol system. With orders to assist the \[Root.GetName\] against the Xindi weapon threat, the Kumari's arrival may tip the balance in the coming battle.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.53.a`

### Effects

- Set country flag *"xindi_chain_andor_helped"*

### Flags set

`xindi_chain_andor_helped`

## Triggered By (1)

Events that fire this event:

- [The Kumari](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.91.md) (`STH_united_earth_story.91`) - via option 1 "Allow the Seleya to depart."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Kumari](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.91.md) (`STH_united_earth_story.91`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Kumari](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.91.md) (`STH_united_earth_story.91`)
- depth 1: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.53.md) (`STH_united_earth_story.53`) <- **this event**

## Flags set by this event

`xindi_chain_andor_helped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

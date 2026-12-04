# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.3`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

\[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has made a surprise announcement forgiving what the \[From.GetSpeciesName\] people see as an ongoing transgression on the part of the \[Root.GetName\].

Shortly after first contact with the \[From.GetName\], their \[From.GetRulerTitle\] arranged for the transfer of the colAndor scrolls to \[Root.Capital.GetName\].

The scrolls are of enormous cultural value as the earliest known documentation of modern \[From.GetSpeciesName\] political theory, and the \[From.GetSpeciesName\] government has long claimed that they were kept on \[Root.Capital.GetName\] beyond the terms agreed, a claim that the \[Root.GetName\] has rejected.

Forgiving the incident paves the way for better relations going forward.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_tellarite_story.3.a`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"colAndorScrollsStolen"*
  - Set country flag *"colAndorScrollsGifted"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - **Remove Opinion Modifier:**
      - Who: Event Target:Tellarian Technocracy
      - Modifier: Stolen colAndor Scrolls

### Flags set

`colAndorScrollsGifted`

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`) - via option 2 "The past is the past."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.3.md) (`STH_tellarite_story.3`) <- **this event**

## Flags set by this event

`colAndorScrollsGifted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

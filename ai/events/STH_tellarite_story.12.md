# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.12`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `andorian_room` ([image](https://www.stnewhorizons.org/pictures/andorian_room.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

Ah, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. Greetings from the \[FromFrom.GetName\].

I come to you today to ask that you reconsider the request of the \[From.GetName\] and return the colAndor scrolls to their rightful place on \[From.Capital.GetName\].

## Options (3)

1. The answer is still no.
2. Perhaps we can negotiate a deal?
3. Very well, the scrolls will return to \[From.Capital.GetName\].

## Option 1 of 3: The answer is still no.

Button text key: `STH_tellarite_story.12.b`

### Effects

- **Response text:** I fear that our \[From.GetSpeciesName\] friends may not take kindly to that answer, \[Root.GetRulerTitle\].
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_tellarite_story.14](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) after 10 days
  - **The source's source:**
    - Trigger event [STH_tellarite_story.6](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.6.md) after 10 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.6.md) (`STH_tellarite_story.6`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) (`STH_tellarite_story.14`)

## Option 2 of 3: Perhaps we can negotiate a deal?

Button text key: `STH_tellarite_story.12.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 300

### Effects

- **Response text:** A deal? I am authorised by our \[From.GetSpeciesName\] friends to formalise a loan in perpetuity with certain conditions to ensure access to citizens of the \[From.GetName\]...
- Gain Energy Credits -300
- ***Behind the scenes:***
  - Remove country flag *"colAndorScrollsStolen"*
  - **The source:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Tellarian Technocracy
      - Modifier: Stolen colAndor Scrolls
    - **Remove Opinion Modifier:**
      - Who: Event Target:Tellarian Technocracy
      - Modifier: Favorable Trade Deal
    - Trigger event [STH_tellarite_story.25](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) after 10 days
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope
        - Is the same as The root scope -> The source
    - Trigger event [STH_tellarite_story.28](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) after 10 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) (`STH_tellarite_story.28`)

## Option 3 of 3: Very well, the scrolls will return to \[From.Capital.GetName\].

Button text key: `STH_tellarite_story.12.d`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- **Response text:** I must say \[Root.GetRulerTitle\], I did not expect such... graciousness. I will convey the good news to \[From.GetRulerTitle\] \[From.GetRulerName\].
- Medium Fixed Influence Cost: **yes**
- **Transfer Relic:**
  - Target Country: Root.From
  - Country: Root
  - Relic: colAndor Scrolls
- ***Behind the scenes:***
  - Remove country flag *"colAndorScrollsStolen"*
  - Trigger event [STH_tellarite_story.30](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) after 28 days
  - **The source:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Tellarian Technocracy
      - Modifier: Stolen colAndor Scrolls
    - Trigger event [STH_tellarite_story.26](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) after 10 days
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope
        - Is the same as The root scope -> The source
    - Trigger event [STH_tellarite_story.27](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) after 10 days

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) (`STH_tellarite_story.27`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`)

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`) - via option 2 "We will assist our \[From.GetSpeciesName\] allies, of course."

## Triggers (7)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.6.md) (`STH_tellarite_story.6`) - from option 1
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) (`STH_tellarite_story.14`) - from option 1
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`) - from option 2
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`) - from option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) (`STH_tellarite_story.27`) - from option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) (`STH_tellarite_story.28`) - from option 2
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`) - from option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

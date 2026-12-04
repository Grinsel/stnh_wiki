# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.2`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `andorian_room` ([image](https://www.stnewhorizons.org/pictures/andorian_room.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

Good day from the \[From.GetName\], \[Root.GetRulerTitle\] \[Root.GetRulerName\]. I come with a proposal. For too long have the colAndor scrolls remained away from \[From.Capital.GetName\]. Too long have they been kept on \[Root.Capital.GetName\]!

My proposal is this, return the scrolls to us and we will forgive the bad faith on which they were taken.

## Options (4)

1. The colAndor scrolls?
2. The scrolls will remain on \[Root.Capital.GetName\].
3. Perhaps we can negotiate a deal?
4. Very well, the scrolls will return to \[From.Capital.GetName\].

## Option 1 of 4: The colAndor scrolls?

Button text key: `STH_tellarite_story.2.a`

### Effects

- **Response text:** Yes, they were presented to a predecessor of yours many years ago following the first contact between our peoples. We intended them to be a temporary loan between friends, until your \[Root.GetRulerTitle\] Ger decided to keep them! My people demand their return and I would prefer to do so peacefully. They are one of our most prized artefacts, detailing methods of government still in effect today. But if you don't even know what they are... then what value do they have for you? Return them to us and you have lost nothing while earning our gratitude. We may be quick to anger but we are also quick to forgive.
- *Dialog only - no gameplay effects*

## Option 2 of 4: The scrolls will remain on \[Root.Capital.GetName\].

Button text key: `STH_tellarite_story.2.b`

### Effects

- **Response text:** You may find that to be a costly mistake, \[Root.GetRulerTitle\].
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_tellarite_story.4](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`)

## Option 3 of 4: Perhaps we can negotiate a deal?

Button text key: `STH_tellarite_story.2.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 300

### Effects

- **Response text:** A deal? \[Root.GetRulerTitle\] the artefacts of my world are not for sale! Now I am prepared to formalise a loan in perpetuity with certain conditions to ensure access to citizens of the \[From.GetName\]...
- Gain Energy Credits -300
- ***Behind the scenes:***
  - Remove country flag *"colAndorScrollsStolen"*
  - **The source:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Tellarian Technocracy
      - Modifier: Stolen colAndor Scrolls
    - Trigger event [STH_tellarite_story.25](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) after 10 days
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Has communications with The root scope -> The source
      - **None of these:**
        - Is the same as The root scope
        - Is the same as The root scope -> The source
    - Trigger event [STH_tellarite_story.28](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) (`STH_tellarite_story.28`)

## Option 4 of 4: Very well, the scrolls will return to \[From.Capital.GetName\].

Button text key: `STH_tellarite_story.2.d`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- **Response text:** I must say \[Root.GetRulerTitle\], I did not expect such... graciousness from a \[Root.Leader.GetSpeciesName\]. I feel this is a new beginning for our peoples!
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

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) (`STH_tellarite_story.27`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`)

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`) - via option 1 "Press the issue."

## Triggers (6)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`) - from option 2
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`) - from option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`) - from option 4
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) (`STH_tellarite_story.27`) - from option 4
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) (`STH_tellarite_story.28`) - from option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`) - from option 4

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

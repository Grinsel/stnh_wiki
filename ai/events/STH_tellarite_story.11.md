# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.11`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `andorian_room` ([image](https://www.stnewhorizons.org/pictures/andorian_room.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

Greetings from the \[From.GetName\], \[Root.GetRulerTitle\] \[Root.GetRulerName\]. I wish it were not so but I'm afraid I must request a favour from the \[Root.GetSpeciesName\] people. The \[FromFrom.GetName\] has long refused to return the colAndor scrolls to their rightful home on \[From.Capital.GetName\]. Would you be willing to represent us in this matter?

## Options (3)

1. Unfortunate.
2. We will assist our \[From.GetSpeciesName\] allies, of course.
3. This is not our concern.

## Option 1 of 3: Unfortunate.

Button text key: `STH_tellarite_story.11.a`

### Effects

- **Response text:** They were presented to the \[FromFrom.GetSpeciesName\] \[FromFrom.GetRulerTitle\] shortly after our first contact between our peoples. The \[FromFrom.GetSpeciesName\] government have since betrayed us and claimed the temporary nature of the arrangement was never agreed. The scrolls have enormous cultural value as the earliest known documentation of modern \[From.GetSpeciesName\] political theory. Their presence on \[FromFrom.Capital.GetName\] is proving intolerable to many on \[From.Capital.GetName\]!
- *Dialog only - no gameplay effects*

## Option 2 of 3: We will assist our \[From.GetSpeciesName\] allies, of course.

Button text key: `STH_tellarite_story.11.b`

### Effects

- **Response text:** You have our gratitude!
- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_tellarite_story.12](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`)

## Option 3 of 3: This is not our concern.

Button text key: `STH_tellarite_story.11.c`

### Effects

- **Response text:** Very well, so be it.
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_tellarite_story.13](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.13.md) after 10 days
  - **The source's source:**
    - Trigger event [STH_tellarite_story.5](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.5.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.5.md) (`STH_tellarite_story.5`)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.13.md) (`STH_tellarite_story.13`)

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.10.md) (`STH_tellarite_story.10`) - via option 1 "Ask \[allyCountry1.GetName\].", option 2 "Ask \[allyCountry2.GetName\].", option 3 "Ask \[allyCountry3.GetName\]."

## Triggers (3)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.5.md) (`STH_tellarite_story.5`) - from option 3
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`) - from option 2
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.13.md) (`STH_tellarite_story.13`) - from option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

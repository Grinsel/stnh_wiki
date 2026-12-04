# Shadows of P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.11`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Shadows of P'Jem (text key `STH_vulcan_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationAndor` ([image](https://www.stnewhorizons.org/pictures/federationAndor.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

After several days debating the available evidence, the Admiralty has authorised the dispatch of a strike team to \[FromFrom.GetName\].

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"andorian_empire"* is set
    - **For any subject where:**
      - Country flag *"vulcan_high_command"* is set
- Is Tng Era: **no**
- The source exists
- The source's source exists
- **The source's source:**
  - **The owner:**
    - Is the same as The root scope -> The source

## Options (2)

1. Understood.
2. Understood.

## Option 1 of 2: Understood.

Button text key: `STH_vulcan_story.11.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Assemble Strike Team
  - Owner: Root
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 11`

## Option 2 of 2: Understood.

Button text key: `STH_vulcan_story.11.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Huge Fixed Engineering Reward: **yes**
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
  - Trigger event [STH_vulcan_story.20](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) after 90 days (random delay up to 10 days)

### Triggers events

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)

## Triggered By (1)

Events that fire this event:

- [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`) - via option 1 "\[Root.Capital.GetName\] must respond!"

## Triggers (1)

Events this event fires:

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`)
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`) <- **this event**
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`)
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

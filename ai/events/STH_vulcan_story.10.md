# Rumours from \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_vulcan_story.10`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Rumours from \[FromFrom.GetName\] (text key `STH_vulcan_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationAndor` ([image](https://www.stnewhorizons.org/pictures/federationAndor.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[Root.GetName\] has been contacted by a monk from the \[From.GetSpeciesName\] holy world of \[FromFrom.GetName\], claiming to have intelligence vital to \[Root.GetSpeciesName\] interests.

Apparently angered - or as close to it as a \[From.GetSpeciesName\] can get - by the desecration of the largest monastery on \[FromFrom.GetName\], the monk claims that a subspace listening post has been constructed there designed to spy on the \[Root.GetName\].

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Pjem Planet
  - Remember this as target *"pjem_planet"*

## Options (2)

1. \[Root.Capital.GetName\] must respond!
2. This is just a \[From.GetSpeciesName\] lie.

## Option 1 of 2: \[Root.Capital.GetName\] must respond!

Button text key: `STH_vulcan_story.10.a`

### Effects

- Trigger event [STH_vulcan_story.11](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)

## Option 2 of 2: This is just a \[From.GetSpeciesName\] lie.

Button text key: `STH_vulcan_story.10.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Remove country flag *"pjem_crisis"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggers (1)

Events this event fires:

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`) <- **this event**
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`)
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

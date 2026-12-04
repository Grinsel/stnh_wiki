# Our forces were defeated

- **Type:** Event
- **ID:** `STH_sona_story.28`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.28](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Our forces were defeated (text key `STH_sona_story.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

With our plans to take Ba'ku by force in tatters and the news having reached \[baku_planet_country.GetName\] seat of power that we betrayed them we must decide on our next course of action. Do we beg for forgiveness and hope they do not unleash their forces on us or do we go on the offensive?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"baku_planet_country"* is set
  - Set country flag *"country_betrayer"* (900 days)

## Options (2)

1. Issue an apology.
2. React with anger.

## Option 1 of 2: Issue an apology.

Button text key: `STH_sona_story.28.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"baku_planet_country"* is set
    - Trigger event [STH_sona_story.29](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`)

## Option 2 of 2: React with anger.

Button text key: `STH_sona_story.28.b`

### Effects

- Set country flag *"country_betrayed"* (900 days)
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:Baku Planet Country
  - `days = 900`
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"baku_planet_country"* is set
    - Trigger event [STH_sona_story.30](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) after 2 days

### Triggers events

- [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`)

### Flags set

`country_betrayed`

## Triggered By (1)

Events that fire this event:

- [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`) - from option 1
- [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`)
- depth 1: [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`) <- **this event**
- depth 2: [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`)
- depth 2: [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`)

## Flags set by this event

`country_betrayed`, `country_betrayer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

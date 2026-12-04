# Fountain of Youth

- **Type:** Event
- **ID:** `STH_sona_story.2`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Fountain of Youth (text key `STH_sona_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_baku_briar_patch` ([image](https://www.stnewhorizons.org/pictures/baku_briar_patch.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

For too long we have been forced to sit on the sidelines and watch the wretche Ba'ku live off our birthright having forced us from a world that we should have inherited.

Our contacts within \[baku_planet_country.GetName\], who own the space the Briar Patch sits within, and they believe now is the time to approach them about a joint venture.

Once we have access we can dispose of any 'temporary alliance'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **Any one of:**
      - **For any system within borders where:**
        - Star flag *"baku_homeworld"* is set
      - **For any owned planet where:**
        - Has Carrier Flag: Baku Homeworld
    - **For any system within borders where:**
      - Star flag *"baku_homeworld"* is set
  - Remember this globally as target *"baku_planet_country"*
  - Set country flag *"baku_planet_country"*

## Options (2)

1. Yes, begin the operation.
2. No, we should be done with the Ba'ku.

## Option 1 of 2: Yes, begin the operation.

Button text key: `STH_sona_story.2.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"baku_planet_country"* is set
  - Trigger event [STH_sona_story.3](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)

## Option 2 of 2: No, we should be done with the Ba'ku.

Button text key: `STH_sona_story.2.b`

## Triggered By (1)

Events that fire this event:

- [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`) <- **this event**

## Flags set by this event

`baku_planet_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

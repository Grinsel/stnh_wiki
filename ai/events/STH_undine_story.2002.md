# Gomtuu Found

- **Type:** Event
- **ID:** `STH_undine_story.2002`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2002](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Gomtuu Found (text key `STH_undine_story.2002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:gomtuuLocation`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The strange beast refer to itself as the Gomtuu and is more creature than ship. It is hard to determine its intentions, but it does appear to possess psychic abilities as well as a great many years of travel.

One of our Undine warriors should be able to easily open communications with the creature.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_recovered"*
- Create Undine Gomtuu Country: **yes**
- **The newly created country:**
  - Set country flag *"undine_gomtuu_country"*
  - Remember this globally as target *"undine_gomtuu_country"*
  - **For every country:**
    - Establish Communications No Message: Prev
- **Target "undine gomtuu country":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
    - Name: Gomtuu'S Mate
    - **Effect:**
      - Transfer ownership to: Target "undine gomtuu country"
      - **Create a new ship:**
        - Name: Gomtuu
        - Design: Gomtuu
      - Set Location: Event Target:Undine Gomtuu Location
  - **The newly created fleet:**
    - Set fleet flag *"undine_gomtuu_fleet"*
    - Set Fleet Stance: Passive
    - Remember this globally as target *"undine_gomtuu_fleet"*

## Options (1)

1. Speak with the beast.

## Option 1 of 1: Speak with the beast.

Button text key: `STH_undine_story.2002.a`

### Effects

- Trigger event [STH_undine_story.2003](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) after 1 days

### Triggers events

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`)

## Triggers (1)

Events this event fires:

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`) <- **this event**
- depth 1: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`)
- depth 2: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`)
- depth 3: [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`)
- depth 3: [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

## Flags set by this event

`sth_gomtuu_recovered`, `undine_gomtuu_country`, `undine_gomtuu_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

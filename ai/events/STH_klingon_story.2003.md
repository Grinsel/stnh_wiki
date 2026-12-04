# Devastating Attack in Khitomer System

- **Type:** Event
- **ID:** `STH_klingon_story.2003`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2003](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Devastating Attack in Khitomer System (text key `STH_klingon_story.2003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Chancellor \[Root.GetRulerName\] our defences in the Khitomer System have failed us, it appears that they have been sabotaged allowing a fleet of vessels through. Our warriors on the luna colonies have already perished at the hands of these cowardly fiends. Our experts say that cannot restore our defences and fleet coordination in time to prevent widespread losses. Should we call for aid or sacrifice our honourable warriors?

## Options (2)

1. Accept the offer.
2. Reject the offer.

## Option 1 of 2: Accept the offer.

Button text key: `STH_klingon_story.2003.a`

### Effects

- *Log: "STH_klingon_story.2003: Khitomer - asked for help"*
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_klingon_story.2004](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) after 3 days
- Apply opinion modifier *"opinion_khitomer_aid"* towards Target "rescueCountry"
- End Rivalry: Event Target:RescueCountry
- **Set Closed Borders:**
  - Who: Event Target:RescueCountry
  - Status: **no**
  - +5 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`)

## Option 2 of 2: Reject the offer.

Button text key: `STH_klingon_story.2003.b`

### Effects

- *Log: "STH_klingon_story.2003: Khitomer - rejected help"*
- ***Behind the scenes:***
  - Trigger event [STH_klingon_story.2007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) after 28 days (random delay up to 3 days)
  - **The source:**
    - Trigger event [STH_klingon_story.2007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) after 7 days
  - **Set Closed Borders:**
    - Who: Event Target:RescueCountry
    - Status: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)

## Triggered By (1)

Events that fire this event:

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`) - via option 1 "Prepare to send the klingons aid.", option 2 "Leave the Klingons to deal with the situation."

## Triggers (2)

Events this event fires:

- [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`) - from option 1
- [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`)
- depth 2: [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`) <- **this event**
- depth 3: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`)
- depth 3: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)
- depth 4: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2005.md) (`STH_klingon_story.2005`)
- depth 5: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

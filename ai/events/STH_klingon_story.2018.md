# Send a team to Khitomer

- **Type:** Event
- **ID:** `STH_klingon_story.2018`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2018](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Send a team to Khitomer (text key `STH_klingon_story.2018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our away teams are ready to head to the planet's surface, our preliminary analysis suggests that the romulans were after specific intel and research that appears to have been underway. With the disarray that is taking place on the planet we have the opportunity to obtain this information and boost our standings with the Romulans or continue our mission of peace and look to cement a better relationship with the Klingons.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - Remember this as target *"khitomer_planet"*

## Options (2)

1. We came to aid the Klingons.
2. Obtain the research for Romulus.

## Option 1 of 2: We came to aid the Klingons.

Button text key: `STH_klingon_story.2018.a`

### Effects

- **Enable special project:**
  - Name: Send aid to Khitomer
  - Owner: Root
  - Location: Event Target:Khitomer Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 70`

## Option 2 of 2: Obtain the research for Romulus.

Button text key: `STH_klingon_story.2018.b`

### Effects

- **Enable special project:**
  - Name: Betray the Klingon Empire
  - Owner: Root
  - Location: Event Target:Khitomer Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

## Triggered By (1)

Events that fire this event:

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`) - via option 1 "Condemn the Romulans and provide help.", option 2 "Provide help only."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md)
- depth 1: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`)
- depth 3: [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

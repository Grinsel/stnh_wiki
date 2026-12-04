# Contact Report: Remnants

- **Type:** Event
- **ID:** `story.5`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.5](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Remnants (text key `story.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

The \[Root.GetName\] is abuzz with news of the alien remnants that were recently studied.

These remains are considered definitive proof of intelligent, purposeful alien activity at some point in the past - we may still be alone now, but we are at least not the first to be so.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 2 of 5

We have confirmed the first material traces of intelligent alien life on a foreign world.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 5

The administration on \[Root.Capital.GetName\] received the report on the alien remnants with some apprehension.

The remains in question are now widely considered to be definitive proof of unknown forces once having been active in the galaxy, though some prominent \[Root.GetSpeciesAdj\] thinkers reject this in favor of identifying the traces as "freak geological formations" or "results of curious natural phenomena."

**Condition** (this text is used if):

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Description variant 4 of 5

\[Root.GetSpeciesAdj\] xenologists are practically falling over themselves to publish their takes on the recent findings of alien life.

This fevered storm in the scientific community has had some negative, yet temporary, impact on pursuits in other fields.

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 5 of 5

"Intelligent life taunts with pointed absence" reads a popular newsnet post on \[Root.Capital.GetName\]. The people of the \[Root.GetName\] are apparently finding some humor in the fact that lower forms of alien life are now a matter of public record, but potential equals from other stars continue to elude us.

The report on the traces of alien life that were recently found seemingly only add an ironic twist to the situation.

**Condition** (this text is used if):

- Country flag *"Story1"* is set OR Country flag *"Story2"* is set OR Country flag *"Story3"* is set OR Country flag *"Story4"* is set

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"Story5"* is set
  - Country flag *"Story6"* is set
  - Country flag *"Story7"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"StoryFirst"* is set
- **Then do:**
  - Set country flag *"StoryFirst"*
- **If the following is true:**
  - **Not:** Country flag *"first_alien_life"* is set
- **Then do:**
  - Set country flag *"first_alien_life"*
- Set country flag *"Story5"*

## Options (1)

1. Remarkable.

## Option 1 of 1: Remarkable.

Button text key: `REMARKABLE`

## Triggered By (61)

Events that fire this event:

- [Pirate Treasure](https://www.stnewhorizons.org/ai/events/anomaly.5.md) (`anomaly.5`) - via its own effects (not a specific option)
- [Derelict Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.25.md) (`anomaly.25`) - via its own effects (not a specific option)
- [Junkyard](https://www.stnewhorizons.org/ai/events/anomaly.30.md) (`anomaly.30`) - via its own effects (not a specific option)
- [Crashed Scout Craft](https://www.stnewhorizons.org/ai/events/anomaly.35.md) (`anomaly.35`) - via its own effects (not a specific option)
- [Automated Mining Base](https://www.stnewhorizons.org/ai/events/anomaly.40.md) (`anomaly.40`) - via its own effects (not a specific option)
- [Crashed Ore Freighter](https://www.stnewhorizons.org/ai/events/anomaly.65.md) (`anomaly.65`) - via its own effects (not a specific option)
- [Important to Someone Else](https://www.stnewhorizons.org/ai/events/anomaly.95.md) (`anomaly.95`) - via its own effects (not a specific option)
- [Cell Cells](https://www.stnewhorizons.org/ai/events/anomaly.115.md) (`anomaly.115`) - via option 1 "Fascinating."
- [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.120.md) (`anomaly.120`) - via option 1 "Image them for the archives.", option 2 "They are... beautiful."
- [Abandoned Amusement Park](https://www.stnewhorizons.org/ai/events/anomaly.135.md) (`anomaly.135`) - via its own effects (not a specific option)
- [Misty Shores](https://www.stnewhorizons.org/ai/events/anomaly.195.md) (`anomaly.195`) - via option 1 "Fascinating."
- [Geothermal](https://www.stnewhorizons.org/ai/events/anomaly.200.md) (`anomaly.200`) - via option 1 "Excellent."
- [Lightshow](https://www.stnewhorizons.org/ai/events/anomaly.235.md) (`anomaly.235`) - via option 1 "Interesting.", option 2 "We could use that technology."
- [A Whiff of Something](https://www.stnewhorizons.org/ai/events/anomaly.250.md) (`anomaly.250`) - via option 1 "Malodorous."
- [Apocalypse Past](https://www.stnewhorizons.org/ai/events/anomaly.255.md) (`anomaly.255`) - via option 1 "Then dissuaded we shall be.", option 2 "Find those weapons."
- [Mineral Factorial](https://www.stnewhorizons.org/ai/events/anomaly.260.md) (`anomaly.260`) - via option 1 "Most excellent."
- [Alien Drag Racing](https://www.stnewhorizons.org/ai/events/anomaly.265.md) (`anomaly.265`) - via option 1 "Vroom."
- [Fender Bender](https://www.stnewhorizons.org/ai/events/anomaly.270.md) (`anomaly.270`) - via option 1 "How odd."
- [Abandoned Thrusting](https://www.stnewhorizons.org/ai/events/anomaly.275.md) (`anomaly.275`) - via option 1 "Make it so.", option 2 "Leave the alien devilry be."
- [Up is Down](https://www.stnewhorizons.org/ai/events/anomaly.295.md) (`anomaly.295`) - via option 1 "A disturbing thought."
- [Abandoned Cargo Pod](https://www.stnewhorizons.org/ai/events/anomaly.305.md) (`anomaly.305`) - via its own effects (not a specific option)
- [Social Experiment](https://www.stnewhorizons.org/ai/events/anomaly.310.md) (`anomaly.310`) - via its own effects (not a specific option)
- [Aerostat Colonies](https://www.stnewhorizons.org/ai/events/anomaly.315.md) (`anomaly.315`) - via its own effects (not a specific option)
- [Debris Field](https://www.stnewhorizons.org/ai/events/anomaly.320.md) (`anomaly.320`) - via its own effects (not a specific option)
- [Crushed Cruiser](https://www.stnewhorizons.org/ai/events/anomaly.325.md) (`anomaly.325`) - via its own effects (not a specific option)
- [Mummified Pilot](https://www.stnewhorizons.org/ai/events/anomaly.625.md) (`anomaly.625`) - via its own effects (not a specific option)
- [Ancient Life Pod](https://www.stnewhorizons.org/ai/events/anomaly.630.md) (`anomaly.630`) - via its own effects (not a specific option)
- [Alien Writing](https://www.stnewhorizons.org/ai/events/anomaly.635.md) (`anomaly.635`) - via its own effects (not a specific option)
- [Solar Sailer](https://www.stnewhorizons.org/ai/events/anomaly.650.md) (`anomaly.650`) - via its own effects (not a specific option)
- [Glancing Hit](https://www.stnewhorizons.org/ai/events/anomaly.655.md) (`anomaly.655`) - via its own effects (not a specific option)
- [Towed Asteroid](https://www.stnewhorizons.org/ai/events/anomaly.660.md) (`anomaly.660`) - via its own effects (not a specific option)
- [Nuclear Devastation](https://www.stnewhorizons.org/ai/events/anomaly.670.md) (`anomaly.670`) - via its own effects (not a specific option)
- [Runaway Greenhouse Effect](https://www.stnewhorizons.org/ai/events/anomaly.685.md) (`anomaly.685`) - via its own effects (not a specific option)
- [Ammonia Biosphere](https://www.stnewhorizons.org/ai/events/anomaly.690.md) (`anomaly.690`) - via its own effects (not a specific option)
- [Ancient Survey Marker](https://www.stnewhorizons.org/ai/events/anomaly.705.md) (`anomaly.705`) - via its own effects (not a specific option)
- [Signs of Battle](https://www.stnewhorizons.org/ai/events/anomaly.2530.md) (`anomaly.2530`) - via its own effects (not a specific option)
- [Alien Mural](https://www.stnewhorizons.org/ai/events/anomaly.2540.md) (`anomaly.2540`) - via its own effects (not a specific option)
- [Automated Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.2550.md) (`anomaly.2550`) - via its own effects (not a specific option)
- [Gilded Cage](https://www.stnewhorizons.org/ai/events/anomaly.3005.md) (`anomaly.3005`) - via option 1 "OK"
- [Crystal Codex](https://www.stnewhorizons.org/ai/events/anomaly.3010.md) (`anomaly.3010`) - via option 2 "Very well."
- [Alien Barracks](https://www.stnewhorizons.org/ai/events/anomaly.3015.md) (`anomaly.3015`) - via option 1 "Acknowledged."
- [Ancient Automata](https://www.stnewhorizons.org/ai/events/anomaly.3025.md) (`anomaly.3025`) - via option 1 "Very interesting."
- [Hard Shoulder](https://www.stnewhorizons.org/ai/events/anomaly.3030.md) (`anomaly.3030`) - via option 1 "No one will miss it, surely.", option 2 "We don't know whence it came or where it is going. Dismantle it."
- [Grinding Lattice](https://www.stnewhorizons.org/ai/events/anomaly.3050.md) (`anomaly.3050`) - via its own effects (not a specific option)
- [Head in the Sand](https://www.stnewhorizons.org/ai/events/anomaly.3060.md) (`anomaly.3060`) - via its own effects (not a specific option)
- [Toy Factory](https://www.stnewhorizons.org/ai/events/anomaly.3080.md) (`anomaly.3080`) - via its own effects (not a specific option)
- [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`) - via its own effects (not a specific option)
- [Lost in Space](https://www.stnewhorizons.org/ai/events/anomaly.4010.md) (`anomaly.4010`) - via its own effects (not a specific option)
- [The Final Rest](https://www.stnewhorizons.org/ai/events/anomaly.4015.md) (`anomaly.4015`) - via its own effects (not a specific option)
- [Leviathan Down](https://www.stnewhorizons.org/ai/events/anomaly.4020.md) (`anomaly.4020`) - via its own effects (not a specific option)
- [The Servants of Sand](https://www.stnewhorizons.org/ai/events/anomaly.4030.md) (`anomaly.4030`) - via its own effects (not a specific option)
- [Mining Your Own Business](https://www.stnewhorizons.org/ai/events/anomaly.4065.md) (`anomaly.4065`) - via its own effects (not a specific option)
- [Abandoned Sensor Array](https://www.stnewhorizons.org/ai/events/anomaly.4080.md) (`anomaly.4080`) - via its own effects (not a specific option)
- [Adrift](https://www.stnewhorizons.org/ai/events/anomaly.4085.md) (`anomaly.4085`) - via its own effects (not a specific option)
- [The Fumes Lie Thick](https://www.stnewhorizons.org/ai/events/anomaly.4105.md) (`anomaly.4105`) - via its own effects (not a specific option)
- [Teachings of Settlers](https://www.stnewhorizons.org/ai/events/anomaly.4135.md) (`anomaly.4135`) - via its own effects (not a specific option)
- [Teachings of Explorers](https://www.stnewhorizons.org/ai/events/anomaly.4140.md) (`anomaly.4140`) - via its own effects (not a specific option)
- [Teachings of Traders](https://www.stnewhorizons.org/ai/events/anomaly.4150.md) (`anomaly.4150`) - via its own effects (not a specific option)
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`) - via its own effects (not a specific option)
- [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`) - via its own effects (not a specific option)
- [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) <- **this event**

## Flags set by this event

`first_alien_life`, `Story5`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

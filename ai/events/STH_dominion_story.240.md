# The Jem'Hadar

- **Type:** Event
- **ID:** `STH_dominion_story.240`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.240](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.240)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Jem'Hadar (text key `STH_dominion_story.240.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_station_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_station_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\<Red Alert, intruder detected\>

I am \[jemhadar_gamma_leader.GetName\] and I speak for the Dominion. We have captured your science team for the crime of trespassing on our territory, they are now prisoners of the Dominion and will be executed for their crimes.

Further attempts to travel beyond the anomaly will be seen as an act of hostility and met with a show of force, this will be your only warning.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Species: Gene-Engineered
      - Is Stnh Commander: **yes**
    - Remember this as target *"jemhadar_gamma_leader"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"dominionTrapResearchFleet"* is set
  - Remember this as target *"dominionTrapResearchFleet_location"*

## Options (5)

1. Active force fields.
2. We have not tresspassed!
3. Release our crew!
4. Send Rescue.
5. Abandon the scientist to their fate.

## Option 1 of 5: Active force fields.

Button text key: `STH_dominion_story.240.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** \<Steps through field with ease\> Such primative means.

## Option 2 of 5: We have not tresspassed!

Button text key: `STH_dominion_story.240.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Gamma Quadrant belongs to the Dominion, be grateful we allow you to keep your own pitiful corner of the galaxy.

## Option 3 of 5: Release our crew!

Button text key: `STH_dominion_story.240.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** They are prisoners of the Dominion and will die as enemies of the Dominion.

## Option 4 of 5: Send Rescue.

Button text key: `STH_dominion_story.240.d`

### Effects

- **Enable special project:**
  - Name: Gamma Quadrant Rescue Mission
  - Location: Event Target:DominionTrapResearchFleet Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Gamma Quadrant Rescue Mission
    - Location: Event Target:DominionTrapResearchFleet Location

## Option 5 of 5: Abandon the scientist to their fate.

Button text key: `STH_dominion_story.240.e`

### Effects

- Gain Unity -100, Influence -50
- Apply opinion modifier *"opinion_leader_assassinated"* towards Target "the dominion"
- ***Behind the scenes:***
  - **Target "the dominion":**
    - Trigger event [STH_dominion_story.239](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) after 4 days

### Triggers events

- [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`)

## Triggered By (1)

Events that fire this event:

- [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`) - via option 1 "We've lost comms with the team."

## Triggers (1)

Events this event fires:

- [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`) - from option 5

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`)
- depth 1: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`) <- **this event**
- depth 2: [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

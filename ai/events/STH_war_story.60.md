# Message from Earth

- **Type:** Event
- **ID:** `STH_war_story.60`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.60](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Message from Earth (text key `STH_war_story.58.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Your attacks against our worlds end now Romulans! We have long suspected you of causing the death and destruction of our people and property.

On this occasion we are giving you a final warning, your fleets are denied access to our territory and any further incursions will be met with the full force of our fleet.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "united federation of planets"

## Options (2)

1. Declare War.
2. Stand down.

## Option 1 of 2: Declare War.

Button text key: `STH_war_story.58.a`

### Effects

- **Add Casus Belli:**
  - Type: Cb Event
  - Who: Event Target:United Federation Of Planets
  - `days = 360`
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "united federation of planets"
    - Is Capital System: **no**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - Star flag *"berengaria_system"* is set
  - **Add Claims:**
    - Who: Event Target:Romulan Star Empire
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "united federation of planets"
    - Is Capital System: **no**
  - **Add Claims:**
    - Who: Event Target:Romulan Star Empire
- Remove global flag *"romulan_earth_war_peace_settlement_triggered"*
- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Earth - Romulan War

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set
- **More likely (x2)** if
  - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"value":{"\<=":"inferior"}}\]

## Option 2 of 2: Stand down.

Button text key: `STH_war_story.58.b`

### Effects

- **Add Casus Belli:**
  - Type: Cb Event
  - Who: Event Target:Romulan Star Empire
  - `days = 360`
- Apply opinion modifier *"opinion_very_concerned"* towards Target "united federation of planets"
- **Target "united federation of planets":**
  - Trigger event [STH_war_story.59](https://www.stnewhorizons.org/ai/events/STH_war_story.59.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2)** if Global flag *"galactic_war_NO"* is set
- **More likely (x10)** if Is at war

### Triggers events

- [Romulan Empire Stands Down](https://www.stnewhorizons.org/ai/events/STH_war_story.59.md) (`STH_war_story.59`)

## Triggered By (1)

Events that fire this event:

- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - via option 1 "This is your final and only warning."

## Triggers (1)

Events this event fires:

- [Romulan Empire Stands Down](https://www.stnewhorizons.org/ai/events/STH_war_story.59.md) (`STH_war_story.59`) - from option 2

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`)
- depth 5: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.60.md) (`STH_war_story.60`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Weak Federation

- **Type:** Event
- **ID:** `STH_war_story.43`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.43](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Weak Federation (text key `STH_war_story.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

We have demonstrated the weakness and cowardice that the Federation demonstrate, they failed to raise the muster to defend their own borders which demonstrates their lack of confidence in their military. Now is our time to attack and put these upstarts back into their place.

We urge you now is the time to declare war!

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"valdoreTrIrrhaimehn"* is set
  - Set leader flag *"valdore_romulan_leader"*
  - Remember this globally as target *"valdore_romulan_leader"*

## Options (2)

1. We will not be forced into War.
2. Declare War.

## Option 1 of 2: We will not be forced into War.

Button text key: `STH_war_story.43.a`

### Effects

- Set country flag *"romulan_earth_war_war_no"*

### Flags set

`romulan_earth_war_war_no`

## Option 2 of 2: Declare War.

Button text key: `STH_war_story.43.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_war_story.44](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)

## Triggered By (1)

Events that fire this event:

- [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`) - via option 1 "We must wait."

## Triggers (1)

Events this event fires:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - from option 2

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`) <- **this event**

## Flags set by this event

`romulan_earth_war_war_no`, `valdore_romulan_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

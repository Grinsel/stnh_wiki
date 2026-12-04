# STH_war_story.124

- **Type:** Event
- **ID:** `STH_war_story.124`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.124](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Target "united federation of planets" exists
- Is at war with Target "united federation of planets"
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Galaxy Planet:**
    - Has Carrier Flag: Planet Cheron
    - Is owned by The root scope OR Is owned by Target "garidian republic"
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Cheron
    - Remember this globally as target *"planet_cheron"*
- **Otherwise, if:**
  - **For any owned planet where:**
    - Is not the capital
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
    - Remember this globally as target *"planet_cheron"*
- **Otherwise:**
  - **The capital planet:**
    - Remember this globally as target *"planet_cheron"*
- **If the following is true:**
  - Country flag *"cheron_romulan_commit"* is set
- **Then do:**
  - Trigger event [STH_war_story.121](https://www.stnewhorizons.org/ai/events/STH_war_story.121.md) after 20 days (random delay up to 10 days)
- **Otherwise, if:**
  - Country flag *"cheron_romulan_trap"* is set
- **Then do:**
  - Trigger event [STH_war_story.122](https://www.stnewhorizons.org/ai/events/STH_war_story.122.md) after 35 days (random delay up to 15 days)
- **Otherwise:**
  - Trigger event [STH_war_story.123](https://www.stnewhorizons.org/ai/events/STH_war_story.123.md) after 20 days (random delay up to 10 days)

## Triggered By (2)

Events that fire this event:

- [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) - via its own effects (not a specific option)
- [Romulan Operational Briefing](https://www.stnewhorizons.org/ai/events/STH_war_story.120.md) (`STH_war_story.120`) - via option 1 "Commit the staging fleets.", option 2 "Turn Cheron into a trap.", option 3 "Use Cheron as a feint."

## Triggers (3)

Events this event fires:

- [The Cheron Concentration](https://www.stnewhorizons.org/ai/events/STH_war_story.121.md) (`STH_war_story.121`) - from the event's own effects (not a specific option)
- [The Cheron Trap](https://www.stnewhorizons.org/ai/events/STH_war_story.122.md) (`STH_war_story.122`) - from the event's own effects (not a specific option)
- [The Cheron Feint](https://www.stnewhorizons.org/ai/events/STH_war_story.123.md) (`STH_war_story.123`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md)
- depth 4: [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

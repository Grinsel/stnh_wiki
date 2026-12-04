# Romulans Declare War

- **Type:** Event
- **ID:** `STH_war_story.44`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.44](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Romulans Declare War (text key `STH_war_story.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

For too long now you have expanded into territory that rightfully belongs to the Romulan Star Empire. we have threatened and warned you, attacked and harmed your people and yet you continue your goal of federating this quadrant. It ends here and now, Consider this a declaration of war from your betters.

## Description variant 2 of 2

We have watched from afar as you united our enemies against us, you move into territory that rightfully belongs to the Romulan Star Empire. We will stand for this disrespect no longer and you will know the wrath of the Raptor.

Consider this a declaration of war!

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "romulan star empire"

## Options (1)

1. We will defend ourselves.

## Option 1 of 1: We will defend ourselves.

Button text key: `STH_war_story.44.a`

### Effects

- **Add Casus Belli:**
  - Type: Cb Event
  - Who: Event Target:Romulan Star Empire
  - `days = 360`
- Remove global flag *"romulan_earth_war_peace_settlement_triggered"*
- **Declare War:**
  - **Target:** event_target:romulan_star_empire
  - Attacker War Goal: Earth - Romulan War
- ***Behind the scenes:***
  - **If the following is true:**
    - Is player-controlled
    - **Not:** Global flag *"battle_of_cheron_started"* is set
    - **Not:** Global flag *"battle_of_cheron_finished"* is set
    - **Not:** Global flag *"battle_of_cheron_resolved"* is set
  - **Then do:**
    - Trigger event [STH_war_story.110](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) after 60 days (random delay up to 30 days)
  - **Otherwise, if:**
    - Is AI-controlled
    - **Not:** Global flag *"battle_of_cheron_finished"* is set
    - **Not:** Global flag *"battle_of_cheron_resolved"* is set
  - **Then do:**
    - Trigger event [STH_war_story.118](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md) after 75 days (random delay up to 25 days)
  - **Pick a random country:**
    - **Where:**
      - Is player-controlled
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.52](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) after 2 days
  - **Pick a random country:**
    - **Where:**
      - Is AI-controlled
      - Country flag *"romulan_star_empire"* is set
      - **Not:** Global flag *"battle_of_cheron_finished"* is set
      - **Not:** Global flag *"battle_of_cheron_resolved"* is set
    - Trigger event [STH_war_story.119](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) after 45 days (random delay up to 20 days)

### Triggers events

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`)
- [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md)

## Triggered By (2)

Events that fire this event:

- [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`) - via option 2 "Declare War."
- [Attack Averted](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md) (`STH_war_story.50`) - via option 2 "Who is behind this?", option 3 "Who is behind this?"

## Triggers (4)

Events this event fires:

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`) - from option 1
- [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`) - from option 1
- [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md) - from option 1
- [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

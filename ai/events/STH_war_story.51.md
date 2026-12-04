# Confront the Romulans

- **Type:** Event
- **ID:** `STH_war_story.51`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.51](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Confront the Romulans (text key `STH_war_story.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Praetor \[romulan_star_empire.ruler.GetName\], your continued attacks against the United Federation of Planets has been noted and will stop now, you have endangered the lives of our citizens and caused significant damage to our property. The Federation might be new, but we are not weak and we will defend ourselves against any and all threats.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "romulan star empire"

## Options (2)

1. This is your final and only warning.
2. We declare War!

## Option 1 of 2: This is your final and only warning.

Button text key: `STH_war_story.51.a`

### Effects

- **Response text:** Be careful with your threats \[Root.GetSpeciesName\] for the Star Empire is not so easily scared.
- **Add Casus Belli:**
  - Type: Cb Event
  - Who: Event Target:Romulan Star Empire
  - `days = 360`
- **Set Closed Borders:**
  - Who: Event Target:Romulan Star Empire
  - Status: **yes**
  - +4000 Forced
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_war_story.60](https://www.stnewhorizons.org/ai/events/STH_war_story.60.md) after 2 days

### Triggers events

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.60.md) (`STH_war_story.60`)

## Option 2 of 2: We declare War!

Button text key: `STH_war_story.51.b`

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

## Triggered By (1)

Events that fire this event:

- [Attack Averted](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md) (`STH_war_story.50`) - via option 1 "Confront the Romulans."

## Triggers (5)

Events this event fires:

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`) - from option 2
- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.60.md) (`STH_war_story.60`) - from option 1
- [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`) - from option 2
- [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md) - from option 2
- [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) - from option 2

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

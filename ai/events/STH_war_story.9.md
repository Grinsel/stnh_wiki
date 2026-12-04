# Ally under attack

- **Type:** Event
- **ID:** `STH_war_story.9`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.9](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Ally under attack (text key `STH_war_story.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

\[Root.GetRulerTitle\]! You must explain the meaning behind the hostile intent coming from a fleet of your ships. Our outlying sensor stations have picked up a fleet of your ships on an inbound course with their defenses up and weapons registering as active.

You will explain this act or it will lead to a response in kind!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Global Event Target: Earth Romulan War Unity Country 2
- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"federation_founder"* is set
    - **Not:** Is the same as Root
    - **Not:** Is at war with Root
    - **Not:** Is Rival: Root
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - **Not:** Has Closed Borders: Root
  - Remember this globally as target *"earth_romulan_war_unity_country_2"*
- **If the following is true:**
  - **Not:** Target "earth romulan war unity country 2" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Is AI-controlled
      - Country flag *"federation_founder"* is set
      - **Not:** Is the same as Root
    - Remember this globally as target *"earth_romulan_war_unity_country_2"*

## Options (3)

1. We have ordered no attack on your people.
2. We will send a ship to support you.
3. How dare you speak to us this way.

## Option 1 of 3: We have ordered no attack on your people.

Button text key: `STH_war_story.9.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Your inbound fleet clearly feels different.

## Option 2 of 3: We will send a ship to support you.

Button text key: `STH_war_story.9.b`

### Effects

- Set country flag *"romulan_earth_war_united_no"*
- **Response text:** Perhaps you are telling the truth?
- ***Behind the scenes:***
  - **Set Closed Borders:**
    - Who: Event Target:Earth Romulan War Unity Country 2
    - Status: **no**
    - +600 Forced
  - **Target "earth romulan war unity country 2":**
    - **Set Closed Borders:**
      - Who: Prev
      - Status: **no**
      - +600 Forced
- **Enable special project:**
  - Name: Defend Allies
  - Location: Event Target:Earth Romulan War Unity Country 2.Capital Scope

### Flags set

`romulan_earth_war_united_no`

## Option 3 of 3: How dare you speak to us this way.

Button text key: `STH_war_story.9.c`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "earth romulan war unity country 2"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Is the same as Target "earth romulan war unity country 2"
    - Apply opinion modifier *"opinion_insult"* towards Root
    - **Randomly choose one of:**
      - **70:**
      - **30:**
        - **Declare War:**
          - **Target:** Root
          - Attacker War Goal: Wg Humiliation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`) - via option 1 "We have an inbound communication."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`)
- depth 1: [Battle Report](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) (`STH_war_story.8`)
- depth 1: [Ally under attack](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) (`STH_war_story.9`) <- **this event**

## Flags set by this event

`romulan_earth_war_united_no`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Mysterious signal detected

- **Type:** Event
- **ID:** `STH_romulan_story.651`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.651](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.651)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Mysterious signal detected (text key `STH_romulan_story.651.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_expanseNorthStar1` ([image](https://www.stnewhorizons.org/pictures/northStar1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

Our long-range scanning teams have picked up a strange signal in the vicinity of \[planet_minefield_destination.GetName\], given our long-term aims to expand further into this system \[Root.GetName\] command would like us to send a ship to investigate and confirm there is nothing to be concerned about.

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - **Any one of:**
    - **The planet:**
      - Is Asteroid: **yes**
    - Planet class is **Class D (Geomorteus)**
    - Planet class is **Class C (Geoinactive)**
  - **The star system:**
    - Is Capital System: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - **Any one of:**
      - **The planet:**
        - Is Asteroid: **yes**
      - Planet class is **Class D (Geomorteus)**
      - Planet class is **Class C (Geoinactive)**
    - **The star system:**
      - Is Capital System: **no**
  - Remember this as target *"planet_minefield_destination"*
- Set country flag *"romulan_minefield_country"*
- **If the following is true:**
  - Country flag *"united_earth"* is set
- **Then do:**
  - Set country flag *"romulan_earth_war_earth"*

## Options (3)

1. Send a ship to investigate.
2. Decline the mission.
3. Send a ship to investigate.

## Option 1 of 3: Send a ship to investigate.

Button text key: `STH_romulan_story.651.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Investigate mysterious signal
  - Location: Event Target:Planet Minefield Destination

## Option 2 of 3: Decline the mission.

Button text key: `STH_romulan_story.651.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 3 of 3: Send a ship to investigate.

Button text key: `STH_romulan_story.651.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Science Ship**
    - The leader exists
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10000`
      - Is Fleet Idle: **yes**
  - **The fleet:**
    - Set Location: Event Target:Planet Minefield Destination
  - Trigger event [STH_romulan_story.652](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) after 3 days

### Triggers events

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)

## Triggered By (1)

Events that fire this event:

- [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`) - via option 1 "Begin the plan."

## Triggers (1)

Events this event fires:

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`) - from option 3

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`)
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`) <- **this event**
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

## Flags set by this event

`romulan_earth_war_earth`, `romulan_minefield_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

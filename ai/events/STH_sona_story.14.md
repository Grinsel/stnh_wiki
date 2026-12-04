# Scientist gone rogue

- **Type:** Event
- **ID:** `STH_sona_story.14`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.14](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Scientist gone rogue (text key `STH_sona_story.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

\[Root.GetLeaderTitle\] we have received a message from our operation within the Briar Patch, it appears \[insurrection_leader1.GetName\] has gone rogue and is now holding both our scientists and the Son'a team hostage on the planet's surface. All attempts to communicate with our officer have been ineffective.

We must send in an Admiral to resolve the situation and recover our operation.

## Options (1)

1. Send a ship to the Briar Patch.

## Option 1 of 1: Send a ship to the Briar Patch.

Button text key: `STH_sona_story.14.a`

### Effects

- **The leader:**
  - +230 Add Experience
- **The owner:**
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - **Enable special project:**
      - Name: Insurrection
      - Location: Event Target:Baku Planet
  - **Otherwise, if:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_sona_story.19](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) after 15 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.15](https://www.stnewhorizons.org/ai/events/STH_sona_story.15.md) after 1 days
    - Apply opinion modifier *"opinion_insult"* towards Target "baku planet country"

### Triggers events

- [Betrayal on Ba'ku](https://www.stnewhorizons.org/ai/events/STH_sona_story.15.md) (`STH_sona_story.15`)
- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)

## Triggered By (1)

Events that fire this event:

- [Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.13.md) (`STH_sona_story.13`) - via option 1 "Hold the scientist hostage."

## Triggers (2)

Events this event fires:

- [Betrayal on Ba'ku](https://www.stnewhorizons.org/ai/events/STH_sona_story.15.md) (`STH_sona_story.15`) - from option 1
- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

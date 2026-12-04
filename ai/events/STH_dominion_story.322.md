# A Time to Stand

- **Type:** Event
- **ID:** `STH_dominion_story.322`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.322](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.322)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A Time to Stand (text key `STH_dominion_story.313.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar3` ([image](https://www.stnewhorizons.org/pictures/dominionWar3.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Hello, \[Root.GetRulerTitle\] \[Root.GetRulerName\].

We reach out to you whilst in the depths of a battle for the future of the Alpha Quadrant against the combined forces of the Cardassian Union and the Dominion. We urgently request any assistance you can provide and remind everyone that the Dominion will not stop until they control the whole quadrant.

This is our time to stand united.

## Options (3)

1. Join the war against the Dominion.
2. Join the war on the Dominion's side.
3. This is not our conflict.

## Option 1 of 3: Join the war against the Dominion.

Button text key: `STH_dominion_story.313.a`

### Effects

- Join War: Event Target:Root.Fromfrom
- **The source:**
  - **Add Static War Exhaustion:**
    - Attacker: Event Target:The Dominion
    - Location: Event Target:The Dominion.Capital Scope
    - +0.25 Value For Planet Destruction

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x100)** if
  - Country flag *"klingon_empire"* is set OR Country flag *"lyran_star_empire"* is set OR Country flag *"ferengi_alliance"* is set OR Country flag *"kzinti_empire"* is set

## Option 2 of 3: Join the war on the Dominion's side.

Button text key: `STH_dominion_story.313.c`

### Effects

- Join War: Event Target:The Dominion

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x50)** if
  - Country flag *"sona_command"* is set OR Country flag *"breen_confederacy"* is set

## Option 3 of 3: This is not our conflict.

Button text key: `STH_dominion_story.313.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x5)** if
  - Country flag *"romulan_star_empire"* is set OR Country flag *"tholian_assembly"* is set OR Country flag *"tzenkethi_coalition"* is set

## Triggered By (1)

Events that fire this event:

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`) - via option 1 "Declare war to conquer the Alpha Quadrant."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.322.md) (`STH_dominion_story.322`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

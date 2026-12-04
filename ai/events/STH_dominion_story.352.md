# Cardassians demand independence

- **Type:** Event
- **ID:** `STH_dominion_story.352`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.352](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.352)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Cardassians demand independence (text key `STH_dominion_story.352.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Those arrogant fools on Cardassia have demanded to leave the Dominion. No one has ever had the audacity to demand such a thing and this insult must not be allowed to stand.

## Options (2)

1. Punish them.
2. They are just misguided.

## Option 1 of 2: Punish them.

Button text key: `STH_dominion_story.352.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "cardassian union"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - +80 Add Planet Devastation
- **Every Galaxy Planet:**
  - **Where:**
    - Is owned by Target "cardassian union"
  - +25 Add Planet Devastation
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_dominion_story.377](https://www.stnewhorizons.org/ai/events/STH_dominion_story.377.md) after 30 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Cardassian Rebellion!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.377.md) (`STH_dominion_story.377`)

## Option 2 of 2: They are just misguided.

Button text key: `STH_dominion_story.352.b`

## Triggered By (3)

Events that fire this event:

- [Freedom for Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.350.md) (`STH_dominion_story.350`) - via option 1 "Time for a free Cardassia."
- [`STH_dominion_story.354`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.354.md) - via its own effects (not a specific option)
- [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`) - via option 1 "For Cardassia!", option 2 "Become the Rebellion."

## Triggers (1)

Events this event fires:

- [Cardassian Rebellion!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.377.md) (`STH_dominion_story.377`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 12: [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)
- depth 13: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.361.md) (`STH_dominion_story.361`)
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`)
- depth 16: [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

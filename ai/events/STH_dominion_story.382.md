# Victory at the Battle of Bajor

- **Type:** Event
- **ID:** `STH_dominion_story.382`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.382](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.382)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Victory at the Battle of Bajor (text key `STH_dominion_story.382.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `deep_space9_room` ([image](https://www.stnewhorizons.org/pictures/deep_space9_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our victory in the Bajoran System provides us with an opportunity to remove the mines preventing our reinforcements from joining the battle against our enemies! We should make every effort to bring down the minefield as soon as possible.

## Trigger Conditions

The event can only fire if:

- Global flag *"bajoran_wormhole_mined"* is set
- Is at war with Target "united federation of planets"
- **Any Owned Starbase:**
  - **The star system:**
    - Star flag *"bajoran_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"bajoran_planet_location"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - **Weights:**
      - `base = 5`
      - **Modifier:**
        - `factor = 100000`
        - Leader flag *"dukat"* is set
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"damar"* is set
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"madred"* is set
    - +150 Add Experience
    - Remember this as target *"dominion_war_leader"*

## Options (4)

1. Bring down the mines.
2. Bring down the mines.
3. No.
4. Ask again in 6 months.

## Option 1 of 4: Bring down the mines.

Button text key: `STH_dominion_story.382.a`

### Effects

- Small Fixed Unity Cost: **yes**
- **Enable special project:**
  - Name: Remove the Mines
  - Location: Event Target:Bajoran Planet Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Remove the Mines
    - Location: Event Target:Bajoran Planet Location

## Option 2 of 4: Bring down the mines.

Button text key: `STH_dominion_story.382.a`

### Requires

The option can only be picked if:

- Is AI-controlled

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Science Ship**
  - Trigger event [STH_dominion_story.383](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) after 180 days (random delay up to 20 days)

### Triggers events

- [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`)

## Option 3 of 4: No.

Button text key: `STH_dominion_story.382.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Ask again in 6 months.

Button text key: `STH_dominion_story.382.c`

### Effects

- Trigger event [STH_dominion_story.382](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`)

## Triggered By (2)

Events that fire this event:

- [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md) - via its own effects (not a specific option)
- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`) - via option 4 "Ask again in 6 months."

## Triggers (2)

Events this event fires:

- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`) - from option 4
- [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md)
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) (`STH_dominion_story.381`)
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`) <- **this event**
- depth 2: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`)
- depth 3: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

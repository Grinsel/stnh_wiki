# The Dogs of War

- **Type:** Event
- **ID:** `STH_dominion_story.363`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.363](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.363)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Dogs of War (text key `STH_dominion_story.363.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[cardassian_union.ruler.GetName\], the Founder's patience for the continued failure to have defeated the Alpha Quadrant Alliance is now grating on their tolerance levels.

These failures will not be allowed to continue, provide our forces with more access to your territories and shipyards and we will ensure this war ends in victory for the Dominion... and Cardassia.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Species: Gene-Engineered
    - Remember this as target *"selected_vorta"*

## Options (2)

1. We ... we will obey the will of the Founders.
2. Hands off our territory.

## Option 1 of 2: We ... we will obey the will of the Founders.

Button text key: `STH_dominion_story.363.a`

### Effects

- Set global flag *"cardassian_rebellion_2a"*
- Medium Economy Bundle: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Add Trust:**
    - `amount = 20`
    - Who: Event Target:Cardassian Union
- Apply opinion modifier *"opinion_very_concerned"* towards Target "cardassian union"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "the dominion"
    - **Target:**
      - Is the same as Target "cardassian union"
  - +10 Add Loyalty
- **Pick a random system:**
  - **Where:**
    - Is Capital System: **no**
    - **Any System Planet:**
      - Is not a colony
    - **None of these:**
      - Star flag *"cardassian_homeworld"* is set
      - Star flag *"cardassian_satellite_1"* is set
      - Star flag *"cardassian_satellite_2"* is set
  - Set star flag *"former_cardassian_union_system"*
  - **The star system:**
    - **Starbase:**
      - **The fleet:**
        - Destroy Fleet: This
    - **Create Starbase:**
      - Size: Starbase (Level III)
      - Owner: Root.Owner
      - Module: Gun Battery
      - Module: Shipyard
      - Module: Module Armor
      - Building: Ore Refinery
      - Building: Facility Armor Plating
      - **Effect:**
        - Transfer ownership to: Target "dominion war country"
- **Pick a random system:**
  - **Where:**
    - Is Capital System: **no**
    - **Any System Planet:**
      - Is not a colony
    - **None of these:**
      - Star flag *"cardassian_homeworld"* is set
      - Star flag *"cardassian_satellite_1"* is set
      - Star flag *"cardassian_satellite_2"* is set
  - Set star flag *"former_cardassian_union_system"*
  - **The star system:**
    - **Starbase:**
      - **The fleet:**
        - Destroy Fleet: This
    - **Create Starbase:**
      - Size: Starbase (Level III)
      - Owner: Root.Owner
      - Module: Gun Battery
      - Module: Shipyard
      - Module: Module Armor
      - Building: Ore Refinery
      - Building: Facility Armor Plating
      - **Effect:**
        - Transfer ownership to: Target "dominion war country"
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_dominion_story.364](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) after 90 days (random delay up to 30 days)
    - **50:**
      - Trigger event [STH_dominion_story.365](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) after 180 days (random delay up to 10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1.5`
- **More likely (x10)** if Global flag *"galactic_war_YES"* is set

### Triggers events

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) (`STH_dominion_story.364`)
- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)

### Flags set

`cardassian_rebellion_2a`, `former_cardassian_union_system`

## Option 2 of 2: Hands off our territory.

Button text key: `STH_dominion_story.363.b`

### Effects

- Gain Unity +5000, Influence +5000
- Set global flag *"cardassian_rebellion_2b"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Add Trust:**
    - `amount = -33`
    - Who: Event Target:Cardassian Union
  - Apply opinion modifier *"opinion_very_concerned"* towards Target "the dominion"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "the dominion"
    - **Target:**
      - Is the same as Target "cardassian union"
  - -50 Add Loyalty
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_dominion_story.364](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) after 30 days (random delay up to 10 days)
    - **50:**
      - Trigger event [STH_dominion_story.365](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) after 40 days (random delay up to 10 days)

### Triggers events

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) (`STH_dominion_story.364`)
- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)

### Flags set

`cardassian_rebellion_2b`

## Triggered By (1)

Events that fire this event:

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.362.md) (`STH_dominion_story.362`) - via option 1 "Demand Cardassian Territory."

## Triggers (2)

Events this event fires:

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) (`STH_dominion_story.364`) - from option 1, option 2
- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.362.md) (`STH_dominion_story.362`)
- depth 15: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.363.md) (`STH_dominion_story.363`) <- **this event**

## Flags set by this event

`cardassian_rebellion_2a`, `cardassian_rebellion_2b`, `former_cardassian_union_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

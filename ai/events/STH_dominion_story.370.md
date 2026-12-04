# For Cardassia!

- **Type:** Event
- **ID:** `STH_dominion_story.370`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.370](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.370)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** For Cardassia! (text key `STH_dominion_story.370.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

With the clear favouritism being shown to \[cardassia_jealous.GetName\] over ourselves many within the Cardassian military are starting to chafe at life under the Dominion thumb.

Our leaders resent the feeling of being second class citizens on our own planets and the promises presented by the Founders have yet to materialise and now they take more of our worlds as their own.

This stops here, we must resist and free Cardassia!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **The star system:**
    - Remember this as target *"homeSystem"*
- **For every owned planet:**
  - **Where:**
    - **The star system:**
      - **Not:** Is the same as Target "homeSystem"
  - **Randomly choose one of:**
    - **50:**
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Has an owner
            - **The owner:**
              - Is the same as The root scope
          - Set Carrier Flag: CardassianRebelPlanet
    - **50:**
- **Random Planet Within Border:**
  - **Where:**
    - Is a colony
    - **The star system:**
      - **Not:** Is the same as Target "homeSystem"
    - **Distance:**
      - Source: Root.Capital Scope
      - +5 Min Jumps
  - Remember this as target *"fleet_spawn_planet"*
  - **The star system:**
    - Create Cardassian Rebel Country: **yes**
  - Transfer ownership to: Target "cardassian rebellion"
  - **The star system:**
    - Set star flag *"former_cardassian_union_system"*
    - **Starbase:**
      - **The fleet:**
        - Transfer ownership to: Target "cardassian rebellion"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_rebellion"* is set
  - **Copy Techs From:**
    - **Target:** event_target:cardassian_union
  - Apply modifier **"Cardassian Liberation Front"**
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
- **If the following is true:**
  - Global flag *"cardassian_rebellion_1a"* is set
  - Global flag *"cardassian_rebellion_2a"* is set
- **Then do:**
  - Set variable *"cardassian_base_rebel_strength"* = 10
- **Otherwise, if:**
  - Global flag *"cardassian_rebellion_1a"* is set OR Global flag *"cardassian_rebellion_2a"* is set
- **Then do:**
  - Set variable *"cardassian_base_rebel_strength"* = 7
- **Otherwise:**
  - Set variable *"cardassian_base_rebel_strength"* = 3
- Set country flag *"recent_cardassian_rebellion_boost"* (360 days)
- Trigger event [STH_dominion_story.371](https://www.stnewhorizons.org/ai/events/STH_dominion_story.371.md) after 2 days

## Options (2)

1. For Cardassia!
2. Become the Rebellion.

## Option 1 of 2: For Cardassia!

Button text key: `STH_dominion_story.370.a`

### Effects

- **Target "cardassian rebellion":**
  - **The capital planet -> The star system:**
    - **Add Claims:**
      - Who: Root
      - +10 Num Of Claims
      - Show Notification: **no**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_story.373](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md) after 1 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"quadrant_invasion_target"* is set
    - Trigger event [STH_dominion_story.372](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) after 4 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.352](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) after 2 days

### Triggers events

- [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`)
- [Cardassia Turns on he Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) (`STH_dominion_story.372`)
- [`STH_dominion_story.373`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md)

## Option 2 of 2: Become the Rebellion.

Button text key: `STH_dominion_story.370.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Target "cardassian rebellion":**
  - Set Player: Root
- ***Behind the scenes:***
  - Trigger event [STH_dominion_story.373](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md) after 1 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"quadrant_invasion_target"* is set
    - Trigger event [STH_dominion_story.372](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) after 4 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.352](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) after 2 days
    - **Add Static War Exhaustion:**
      - Attacker: Event Target:The Dominion
      - Location: Event Target:The Dominion.Capital Scope
      - +0.45 Value For Planet Destruction

### Triggers events

- [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`)
- [Cardassia Turns on he Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) (`STH_dominion_story.372`)
- [`STH_dominion_story.373`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md)

## Triggered By (2)

Events that fire this event:

- [Freedom for Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.350.md) (`STH_dominion_story.350`) - via option 1 "Time for a free Cardassia."
- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`) - via option 2 "Cardassia will not stand for this."

## Triggers (4)

Events this event fires:

- [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`) - from option 1, option 2
- [`STH_dominion_story.371`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.371.md) - from the event's own effects (not a specific option)
- [Cardassia Turns on he Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) (`STH_dominion_story.372`) - from option 1, option 2
- [`STH_dominion_story.373`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md) - from option 1, option 2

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
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`) <- **this event**

## Flags set by this event

`former_cardassian_union_system`, `recent_cardassian_rebellion_boost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

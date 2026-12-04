# The outer hull

- **Type:** Event
- **ID:** `STH_borg_story.83`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.83](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.83)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The outer hull (text key `STH_borg_story.83.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deflector_attack` ([image](https://www.stnewhorizons.org/pictures/deflector.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

As the Captain and his team make their way along the outside of the outer hull, the deflector dish comes into view. It appears the earlier assaults against the Borg has had some impact on delaying the Borg's efforts to build the beacon as much of the Deflector Dish's original structure remains intact. With the Captains experience they are able to suggest disconnecting the dish to ensure there is no risk to the ship. This approach would be riskier to the crew, but a direct shot could risk hitting the Dish, which could destroy much of the ship.

## Description variant 2 of 4

As the Captain and his team make their way along the outside of the outer hull, the deflector dish comes into view. Sitting back and allowing the Borg to come to the crew appears to have allowed the Borg to have made advanced progress in building the beacon, there is little left of the ships original component. Looking at the situation the option to disconnect the disk no longer appears to exist, the only option is a well placed shot, but should it miss hitting the dish at this range could cause a massive explosion or even destroy the ship.

## Description variant 3 of 4

As the Commander and his team make their way along the outside of the outer hull, the deflector dish comes into view. It appears the earlier assaults against the Borg has had some impact on delaying the Borg's efforts to build the beacon as much of the Deflector Dish's original structure remains intact. With the Commander experience they are able to suggest disconnecting the dish to ensure there is no risk to the ship. This approach would be riskier to the crew, but a direct shot could risk hitting the Dish, which could destroy much of the ship.

## Description variant 4 of 4

As the Commander and his team make their way along the outside of the outer hull, the deflector dish comes into view. Sitting back and allowing the Borg to come to the crew appears to have allowed the Borg to have made advanced progress in building the beacon, there is little left of the ships original component. Looking at the situation the option to disconnect the disk no longer appears to exist, the only option is a well placed shot, but should it miss hitting the dish at this range could cause a massive explosion or even destroy the ship.

## Options (2)

1. Release the locking clamps.
2. Attempt to fire on the dish.

## Option 1 of 2: Release the locking clamps.

Button text key: `STH_borg_story.83.a`

### Shows if

The option is only shown if:

- Country flag *"first_contact_captain"* is set OR Country flag *"first_contact_commander"* is set
- Country flag *"first_contact_borg_delayed"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 5`
        - Country flag *"first_contact_captain"* is set
      - **Modifier:**
        - `factor = 100`
        - **For any owned leader where:**
          - Leader flag *"sth_first_contact_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_borg_story.87](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) after 1 days
    - **10:**
      - **Modifier:**
        - `factor = 20`
        - Country flag *"first_contact_captain"* is set
      - Trigger event [STH_borg_story.87](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.88](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) after 1 days

### Triggers events

- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) (`STH_borg_story.87`)
- [Unable to destroy the beacon](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) (`STH_borg_story.88`)

## Option 2 of 2: Attempt to fire on the dish.

Button text key: `STH_borg_story.83.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_borg_story.85](https://www.stnewhorizons.org/ai/events/STH_borg_story.85.md) after 1 days
    - **30:**
      - Trigger event [STH_borg_story.84](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.86](https://www.stnewhorizons.org/ai/events/STH_borg_story.86.md) after 1 days

### Triggers events

- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- [The Interplexing Beacon destroyed but ship takes damage](https://www.stnewhorizons.org/ai/events/STH_borg_story.85.md) (`STH_borg_story.85`)
- [Starship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.86.md) (`STH_borg_story.86`)

## Triggered By (1)

Events that fire this event:

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`) - via option 1 "Time for a space walk."

## Triggers (5)

Events this event fires:

- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`) - from option 2
- [The Interplexing Beacon destroyed but ship takes damage](https://www.stnewhorizons.org/ai/events/STH_borg_story.85.md) (`STH_borg_story.85`) - from option 2
- [Starship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.86.md) (`STH_borg_story.86`) - from option 2
- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) (`STH_borg_story.87`) - from option 1
- [Unable to destroy the beacon](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) (`STH_borg_story.88`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

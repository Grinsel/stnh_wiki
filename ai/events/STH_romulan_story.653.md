# Minefield

- **Type:** Event
- **ID:** `STH_romulan_story.653`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.653](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.653)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Minefield (text key `STH_romulan_story.653.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_minefield` ([image](https://www.stnewhorizons.org/pictures/romulan_minefield.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As the mysterious vessel comes closer, the unmistakable outline of a Romulan Warbird fills the screen, and an incoming hail rings out 'this is a warning from the Romulan Star Empire, your expansion brings you close to worlds that we have claimed, consider this a final warning'.

With that the communication drops and \[minefield_leader.GetName\] must now focus on the mine lodged against the ships hull.

## Description variant 2 of 2

As the mysterious vessel comes closer, the ominous outline of a raptor fills the screen, and an incoming hail rings out 'this is a warning, your expansion brings you close to worlds that we have claimed, consider this a final warning'.

With that the communication drops and \[minefield_leader.GetName\] must now focus on the mine lodged against the ships hull.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"minefield_leader_ship"*

## Options (2)

1. Send the Captain to the mine.
2. Attempt to flee the minefield.

## Option 1 of 2: Send the Captain to the mine.

Button text key: `STH_romulan_story.653.a`

### Effects

- **The fleet:**
  - **The leader:**
    - Remember this as target *"minefield_leader"*
    - Set leader flag *"minefield_leader"*
- Trigger event [STH_romulan_story.656](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_romulan_story.654](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) after 2 days
    - Establish Communications No Message: Event Target:Minefield Leader Ship.Owner

### Triggers events

- [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)

### Flags set

`minefield_leader`

## Option 2 of 2: Attempt to flee the minefield.

Button text key: `STH_romulan_story.653.b`

### Effects

- ***Behind the scenes:***
  - Destroy Ship: This
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_star_empire"* is set
      - Trigger event [STH_romulan_story.655](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) after 2 days
      - Establish Communications No Message: Event Target:Minefield Leader Ship.Owner

### Triggers events

- [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)

## Triggered By (1)

Events that fire this event:

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`) - via option 1 "This is worrying."

## Triggers (3)

Events this event fires:

- [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`) - from option 1
- [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`) - from option 2
- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`)
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`) <- **this event**
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

## Flags set by this event

`minefield_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

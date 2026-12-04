# Mine diffused!

- **Type:** Event
- **ID:** `STH_romulan_story.657`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.657](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.657)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Mine diffused! (text key `STH_romulan_story.657.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The mine gives a final beep before going dark and powering down, the captain has successfully diffused the mine and freed it from the hull, with the immediate danger over, the Captain looks out across space to see the Romulan Warbird shimmer out of view.

It is clear that the Romulan Star Empire will be an ongoing threat.

## Description variant 2 of 2

The mine gives a final beep before going dark and powering down, the captain has successfully diffused the mine and freed it from the hull, with the immediate danger over, the Captain looks out across space to see the alien ship shimmer out of view.

It is clear that we have an enemy out there who wishes to see us come to harm.

## Options (1)

1. A huge relief.

## Option 1 of 1: A huge relief.

Button text key: `STH_romulan_story.657.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Small Scaling Unity Reward: **yes**
- **If the following is true:**
  - **The owner:**
    - Has Established Contact: Event Target:Romulan Star Empire
- **Then do:**
  - **The owner:**
    - Apply opinion modifier *"opinion_insult"* towards Target "romulan star empire"

## Triggered By (1)

Events that fire this event:

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`) - via option 1 "Attempt to diffuse the mine."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`)
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`) <- **this event**
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

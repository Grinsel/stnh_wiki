# The flight of the Phoenix

- **Type:** Event
- **ID:** `STH_borg_story.90`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.90](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The flight of the Phoenix (text key `STH_borg_story.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phoenix_1` ([image](https://www.stnewhorizons.org/pictures/phoenix_1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Despite a rough take off, the Phoenix rises from the surface of Earth and through the atmosphere, a few blinking warning lights are quickly handled by Zefram Cochrane, who stares wide eyed at the sight of the blue orb of Earth hanging beautifully in space. Cochrane, now the picture of professionalism, flicks a number of switches as the primitive warp nacelles come online and charge up. It is time to take that first leap to warp speed.

## Description variant 2 of 3

The launch was rough as sparks fly from numerous panels and warning lights flicker on and off in a vain attempt to display some message of alert to the crew. Whether these messages would have meant something to Zefram Cochrane is irrelevant now, the crew must make the best of a bad situation and prepare to take the small ship to warp.

## Description variant 3 of 3

Zefram Cochrane would have loved to know that his ship had been launched as the Phoenix soars out and away from Earth's atmosphere. A few suspicious alarms and trails of smoke from console fill the cramped cockpit. However there is no time like the present to make history and alert the Vulcans to humanity.

## Options (2)

1. Warp speed.
2. Go to warp.

## Option 1 of 2: Warp speed.

Button text key: `STH_borg_story.90.a`

### Shows if

The option is only shown if:

- Country flag *"first_contact_phoneix_good"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.91](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.92](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) after 1 days

### Triggers events

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`)

## Option 2 of 2: Go to warp.

Button text key: `STH_borg_story.90.b`

### Shows if

The option is only shown if:

- Country flag *"first_contact_phoneix_bad"* is set OR Country flag *"first_contact_cochrane_dead"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_borg_story.91](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) after 1 days
    - **70:**
      - Trigger event [STH_borg_story.92](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) after 1 days

### Triggers events

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`)

## Triggered By (1)

Events that fire this event:

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`) - via option 1 "Time to make history.", option 2 "Launch the Phoenix."

## Triggers (2)

Events this event fires:

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`) - from option 1, option 2
- [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`) - from option 1, option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

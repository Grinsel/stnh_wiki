# Intruders!

- **Type:** Event
- **ID:** `STH_terran_story.115`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.115](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Intruders! (text key `STH_terran_story.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_sabotaged` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_sabotaged.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

While the Columbia proceeded through its final system checks before launch, internal sensors detected several unidentified alien lifesigns in main engineering.

Weapons fire is reported, with further reports coming in from the area that some of the intruders have attached explosive devices to the warp core.

Alert response teams are already on their way, but the ship's tactical officer argues that security won't make it there in time, and suggests venting atmosphere from the compartment. This would neutralise everyone in engineering section - both crew and attackers.

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set
- **Not:** Country flag *"terran_nx_destroyed"* is set

## Options (2)

1. Send in the MACO's.
2. Vent the compartment.

## Option 1 of 2: Send in the MACO's.

Button text key: `STH_terran_story.115.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"chose_MACO"*
  - **Randomly choose one of:**
    - **55:**
      - Trigger event [STH_terran_story.117](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md)
    - **35:**
      - Trigger event [STH_terran_story.118](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md)
    - **10:**
      - Trigger event [STH_terran_story.119](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md)

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md) (`STH_terran_story.118`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md) (`STH_terran_story.119`)

### Flags set

`chose_MACO`

## Option 2 of 2: Vent the compartment.

Button text key: `STH_terran_story.115.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"chose_vent"*
  - **The owner:**
    - Small Crew Cost: **yes**
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_terran_story.117](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md)
    - **15:**
      - Trigger event [STH_terran_story.118](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md)
    - **5:**
      - Trigger event [STH_terran_story.119](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md)

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md) (`STH_terran_story.118`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md) (`STH_terran_story.119`)

### Flags set

`chose_vent`

## Triggered By (1)

Events that fire this event:

- [Triumph in Peril](https://www.stnewhorizons.org/ai/events/STH_terran_story.112.md) (`STH_terran_story.112`) - via option 1 "Accelerate the Project.", option 3 "The \[Root.GetName\] will not be intimidated!"

## Triggers (3)

Events this event fires:

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`) - from option 1, option 2
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md) (`STH_terran_story.118`) - from option 1, option 2
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md) (`STH_terran_story.119`) - from option 1, option 2

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`)
- depth 5: [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`) <- **this event**

## Flags set by this event

`chose_MACO`, `chose_vent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

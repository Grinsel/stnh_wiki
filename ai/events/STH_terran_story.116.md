# Mutiny!

- **Type:** Event
- **ID:** `STH_terran_story.116`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.116](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Mutiny! (text key `STH_terran_story.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_stolen` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_stolen.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

ISS Columbia and ISS Avenger have cleared spacedock above \[Root.Capital.GetName\] to join the Enterprise as an honor guard for the Imperial flagship.

As both vessels establish a formation around the Enterprise, the Avenger hails its sister ships. Despite the poor quality of the transmission, the communications officer on the Columbia has identified it as a distress call. A group of alien crew members aboard the Avenger have began a mutiny, aiming to take over the ship. Security efforts are failing and for the most part the battlecruiser has already fallen under hostile control.

The commander of the Enterprise's MACO detachment wants to immediately beam aboard the Avenger and eliminate the traitors. The tactical officer proposes to render the ship inoperable first, to prevent the aliens from firing on the rest of the fleet or escaping, which would be much harder to do so after marines transport over.

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set
- **Not:** Country flag *"terran_nx_destroyed"* is set

## Options (2)

1. Send in the MACO's.
2. Disable the Avenger.

## Option 1 of 2: Send in the MACO's.

Button text key: `STH_terran_story.116.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"chose_MACO"*
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_terran_story.123](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md)
    - **15:**
      - Trigger event [STH_terran_story.124](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md)
    - **5:**
      - Trigger event [STH_terran_story.125](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md)

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md) (`STH_terran_story.124`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`)

### Flags set

`chose_MACO`

## Option 2 of 2: Disable the Avenger.

Button text key: `STH_terran_story.116.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"chose_disable"*
  - **Randomly choose one of:**
    - **55:**
      - Trigger event [STH_terran_story.123](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md)
    - **35:**
      - Trigger event [STH_terran_story.124](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md)
    - **10:**
      - Trigger event [STH_terran_story.125](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md)

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md) (`STH_terran_story.124`)
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`)

### Flags set

`chose_disable`

## Triggered By (1)

Events that fire this event:

- [Triumph in Peril](https://www.stnewhorizons.org/ai/events/STH_terran_story.112.md) (`STH_terran_story.112`) - via option 1 "Accelerate the Project.", option 3 "The \[Root.GetName\] will not be intimidated!"

## Triggers (3)

Events this event fires:

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`) - from option 1, option 2
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md) (`STH_terran_story.124`) - from option 1, option 2
- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`) - from option 1, option 2

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`)
- depth 4: [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`) <- **this event**

## Flags set by this event

`chose_disable`, `chose_MACO`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

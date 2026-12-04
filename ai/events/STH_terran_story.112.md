# Triumph in Peril

- **Type:** Event
- **ID:** `STH_terran_story.112`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.112](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Triumph in Peril (text key `STH_terran_story.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_closetobeready` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_closetobeready.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As the NX-02, named ISS Columbia, nears completion a disturbing rumor has reached Imperial Intelligence. The rebels have learned about the NX Project and are now activating their sleeper operatives within the \[Root.GetName\], planning to sabotage both the Columbia and the NX-03 ISS Avenger, which is currently still in later stages of construction.

With a constant flow of alien slaves on \[Root.Capital.GetName\] spacedocks there is no way to determine if any of them are the operatives in question.

The Intelligence is proposing to tighten security measures around the construction tenfold by conducting constant internal sensor sweeps on both ships, expanding MACO guard personnel and restricting access areas for the aliens.

This will undoubtedly delay the Project, but make a incident far less likely.

An alternative course of actions has been suggested by lead engineers, who believe that with additional resources the remaining ships can be finished much sooner. This would no doubt make it far more difficult for any sabouters to set their plans into motion.

**Condition** (this text is used if):

- **Not:** Country flag *"terran_NX_needs_testing"* is set

## Description variant 2 of 2

As the NX-02, named ISS Columbia, is nearing completion, a disturbing rumor has reached the Imperial Intelligence. Having witnessed the Enterprise's performance in battle, the rebels are now activating their sleeper operatives within the \[Root.GetName\], planning to sabotage both the Columbia and the NX-03 - ISS Avenger, which is currently still in later stages of construction.

With a constant flow of alien slaves on \[Root.Capital.GetName\] spacedocks there is no way to determine if any of them are the operatives in question.

The Intelligence is proposing to tighten security measures around the construction tenfold by conducting constant internal sensor sweeps on both ships, expanding MACO guard personnel and restricting access areas for the aliens.

This will undoubtedly delay the Project, but make a incident far less likely.

An alternative course of actions has been suggested by lead engineers, who believe that with additional resources the remaining ships can be finished much sooner. This would no doubt make it far more difficult for any sabouters to set their plans into motion.

**Condition** (this text is used if):

- Country flag *"terran_NX_needs_testing"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set
- **Not:** Country flag *"terran_nx_destroyed"* is set

## Options (3)

1. Accelerate the Project.
2. Improve security.
3. The \[Root.GetName\] will not be intimidated!

## Option 1 of 3: Accelerate the Project.

Button text key: `STH_terran_story.112.a`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 250

### Effects

- Gain Minerals -250
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_terran_story.115](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) after 7 days
    - **30:**
      - Trigger event [STH_terran_story.116](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) after 7 days
    - **60:**
      - Trigger event [STH_terran_story.114](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) after 7 days

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`)
- [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`)
- [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`)

## Option 2 of 3: Improve security.

Button text key: `STH_terran_story.112.b`

### Effects

- **Enable special project:**
  - Name: Delayed Triumph
  - Owner: Root
  - Location: Root.Capital Scope

## Option 3 of 3: The \[Root.GetName\] will not be intimidated!

Button text key: `STH_terran_story.112.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_terran_story.115](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) after 7 days
    - **30:**
      - Trigger event [STH_terran_story.116](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) after 7 days
    - **40:**
      - Trigger event [STH_terran_story.114](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) after 7 days

### Triggers events

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`)
- [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`)
- [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`)

## Triggers (3)

Events this event fires:

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`) - from option 1, option 3
- [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`) - from option 1, option 3
- [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`) - from option 1, option 3

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`)
- depth 4: [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`)
- depth 5: [Triumph in Peril](https://www.stnewhorizons.org/ai/events/STH_terran_story.112.md) (`STH_terran_story.112`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

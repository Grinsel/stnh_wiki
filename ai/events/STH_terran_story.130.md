# STH_terran_story.130

- **Type:** Event
- **ID:** `STH_terran_story.130`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.130](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_terran_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"builtNX2terran"* is set
- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_NX_needs_testing"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"terran_nx_fleet"* is set
    - **Create a new ship:**
      - Name: Columbia
      - Design: Battlecruiser NX-01
      - Graphical Culture: Terran
      - Prefix: **yes**
      - **Effect:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"terran_nx_02"*
        - Apply modifier **"ENT"**
        - Remember this as target *"terran_nx_02"*
        - Rename to **"Columbia NX-02"**
    - **Create a new ship:**
      - Name: Avenger
      - Design: Battlecruiser NX-01
      - Graphical Culture: Terran
      - Prefix: **yes**
      - **Effect:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"terran_nx_03"*
        - Apply modifier **"ENT"**
        - Remember this as target *"terran_nx_03"*
        - Rename to **"Avenger NX-03"**
- **Otherwise:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"terran_nx_fleet"* is set
    - **Create a new ship:**
      - Name: Columbia
      - Design: Prototype NX
      - Graphical Culture: Terran
      - Prefix: **yes**
      - **Effect:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"terran_nx_02"*
        - Apply modifier **"ENT"**
        - Remember this as target *"terran_nx_02"*
        - Rename to **"Columbia NX-02"**
    - **Create a new ship:**
      - Name: Avenger
      - Design: Prototype NX
      - Graphical Culture: Terran
      - Prefix: **yes**
      - **Effect:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"terran_nx_03"*
        - Apply modifier **"ENT"**
        - Remember this as target *"terran_nx_03"*
        - Rename to **"Avenger NX-03"**
- Trigger event [STH_MirrorUniverse_event.5](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) after 365 days (random delay up to 365 days)

## Triggered By (3)

Events that fire this event:

- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`) - via its own effects (not a specific option)
- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`) - via its own effects (not a specific option)
- [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md) <- **this event**

## Flags set by this event

`hero_ship`, `terran_nx_02`, `terran_nx_03`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The New Enterprise

- **Type:** Event
- **ID:** `STH_terran_story.110`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.110](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The New Enterprise (text key `STH_terran_story.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_combatready` ([image](https://www.stnewhorizons.org/pictures/terran_nx_combatready.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

A testament to the Starfleet's power and an incarnation of the \[Root.GetName\]'s glory, the NX-01, now known as the ISS Enterprise, leaves spacedock with a grace appropriate for her status as the \[Root.GetSpeciesName\] flagship.

This vessel's unique weaponry is expected to be beyond anything the rebels have to offer, and top-of-the-line tactical systems will ensure that the enemy will have nowhere to hide.

However, there is always room for improvement. While the \[Root.GetName\] can proceed with the remainder of the NX Project right away, some high-ranking Starfleet officers believe that the Enterprise should be taken to the frontlines first so that the prototype's performance can be evaluated in combat, as a basis for crew training and equipment configuration on her upcoming sisterships.

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set

## Options (2)

1. She will prove her worth in battle!
2. The \[Root.GetName\] needs those ships!

## Option 1 of 2: She will prove her worth in battle!

Button text key: `STH_terran_story.110.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"terran_NX_needs_testing"*

### Flags set

`terran_NX_needs_testing`

## Option 2 of 2: The \[Root.GetName\] needs those ships!

Button text key: `STH_terran_story.110.b`

### Effects

- **Enable special project:**
  - Name: The Honour Guard
  - Owner: Root
  - Location: Root.Capital Scope
- ***Behind the scenes:***
  - Add Research Option: The NX Project
  - **Add Tech Progress:**
    - Tech: The NX Project
    - +0.5 Progress
  - Add Research Option: YPS Antimatter Intermix Warp Reactor
  - **Add Tech Progress:**
    - Tech: YPS Antimatter Intermix Warp Reactor
    - +0.5 Progress
  - Add Research Option: Shuttlepod
  - **Add Tech Progress:**
    - Tech: Shuttlepod
    - +0.5 Progress
  - Add Research Option: Polarised Hull Plating
  - **Add Tech Progress:**
    - Tech: Polarised Hull Plating
    - +0.5 Progress

## Flags set by this event

`terran_NX_needs_testing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

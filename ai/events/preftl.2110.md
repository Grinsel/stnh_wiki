# Blissful Ignorance

- **Type:** Event
- **ID:** `preftl.2110`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2110](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2110)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Blissful Ignorance (text key `preftl.2110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Unaware of the looming danger, the inhabitants of \[Target.GetName\] continue to experiment with the recently discovered nodal consciousness, making use of its calculations in everything from architecture to education.

Slowing their progress will be difficult, but by introducing a genetically-augmented virus into the planet's water cycle, we should be able to reduce the cognitive power of the individual nodes.

Of course, as with any untested technology, there are unknown risks.

## Trigger Conditions

The event can only fire if:

- Situation Progress: at least 15
- Current Situation Approach: Prevent Singularity
- **Not:** Has Situation Flag: Stifled Singularity

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Stifled Singularity
- **The owner:**
  - Set country flag *"society_insights"*

## Options (1)

1. Introduce the virus.

## Option 1 of 1: Introduce the virus.

Button text key: `preftl.2110.a`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

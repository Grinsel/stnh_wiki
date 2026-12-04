# Locutus Recovered

- **Type:** Event
- **ID:** `STH_borg_story.126`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.126](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Locutus Recovered (text key `STH_borg_story.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Great news! By cleverly using an antimatter spread to blind the Borg sensors, the team was able to beam aboard the Borg Cube undetected. Though they met with resistance inside, the team successfully located and recovered Locutus. Better yet, an analysis of Locutus' connection to the Collective has yielded a tactical advantage: we have set the Cube to engage its regeneration cycle, preventing it from fighting back against our forces.

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_has_locutus"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "borgCollective":**
  - Trigger event [STH_borg_story.128](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) after 1 days
- **The source (3rd level):**
  - **The leader:**
    - Remove leader flag *"wolf359_locutus"*
    - Remove leader flag *"borg_counterpart"*
    - *@ROOT = true*
    - Unassign leader
    - Lose trait: **Assimilated**
    - Lose trait: **Species Counterpart**
    - Gain trait: **Partially Assimilated**
    - Transfer ownership to: ROOT
  - **Every Owned Ship:**
    - Apply modifier **"The Borg Sleep command has been engaged"** for 180 days
  - **Set Timed Fleet Flag:**
    - Flag: Adaptation Lockout
    - `days = 180`
  - Set Event Locked: **no**
- **The source's source:**
  - Set Event Locked: **no**

## Options (1)

1. Brilliantly unorthodox!

## Option 1 of 1: Brilliantly unorthodox!

Button text key: `STH_borg_story.126.a`

### Effects

- Remove country flag *"locutus_rescue_in_progress"*
- Remove country flag *"assimilation_cube_has_locutus"*

## Triggered By (1)

Events that fire this event:

- [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`) - via option 2 "Send the science team."

## Triggers (1)

Events this event fires:

- [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`)
- depth 1: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- depth 1: [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)
- depth 1: [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`) <- **this event**
- depth 2: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`)
- depth 2: [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`)

## Flags set by this event

`adaptation_lockout`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

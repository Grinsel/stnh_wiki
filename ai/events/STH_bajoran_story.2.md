# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.2`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

After extensive consultation between Ranjen Biral and the leading experts on the Denorios Belt, it appears that a clue has at last been uncovered to the location of the Orb of Prophecy.

A surge in neutrinos was detected several months ago localised to a volume one million kilometres in diameter. Extrapolating for orbital drift leaves a region that while substantial is still surveyable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "bajoran system":**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Denorios Belt
    - Remember this as target *"denorios_belt_object_target"*
  - **Create Ambient Object:**
    - Type: Denorios Belt Anomaly
    - Location: Event Target:Denorios Belt Object Target
  - **Last Created Ambient Object:**
    - Remember this globally as target *"denorios_belt_orb_site"*
    - Set Ambient Object Flag: Denorios Belt Orb Site
  - Destroy Ambient Object: Event Target:Denorios Belt Object Target

## Options (1)

1. Prepare the survey.

## Option 1 of 1: Prepare the survey.

Button text key: `STH_bajoran_story.2.a`

### Effects

- **Enable special project:**
  - Name: Denorios Investigation
  - Location: Event Target:Denorios Belt Orb Site
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`) - via option 1 "We must find the Orb."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.2.md) (`STH_bajoran_story.2`) <- **this event**

## Flags set by this event

`denorios_belt_orb_site`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

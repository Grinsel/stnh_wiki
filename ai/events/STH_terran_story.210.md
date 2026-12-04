# Khan Noonien Singh Takes over the Empire

- **Type:** Event
- **ID:** `STH_terran_story.210`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.210](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Khan Noonien Singh Takes over the Empire (text key `STH_terran_story.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_leaderAssimilation1` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation1.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

Khan Noonien Singh's mighty warship hangs in orbit over the Imperial palace, the former Emperor dead at the hand of the Augmented Human. Ready to begin his reign as the new emperor of the Terran people.

Long live the Emperor, Long live the Empire!

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - **Kill leader:**
    - Show Notification: **yes**
- **Create a new leader:**
  - Class: Official
  - Species: Last Created Species
  - Name: Khan Noonien Singh
  - +3 Skill
  - **Traits:**
    - Trait: Army Veteran
    - Trait: Retired Fleet Officer
- **The newly created leader:**
  - Set Gender: Male
  - Set leader flag *"khan_noonien_singh"*
  - Remember this globally as target *"khan_noonien_singh"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - Assign leader: Target "khan noonien singh"

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`) - via option 3 "We surrender, the Terran Empire is yours."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`)
- depth 1: [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`)
- depth 1: [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`)
- depth 2: [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`)
- depth 2: [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`) <- **this event**
- depth 2: [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`)

## Flags set by this event

`khan_noonien_singh`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Incoming Transmission from experiment site

- **Type:** Event
- **ID:** `STH_terran_story.205`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.205](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Incoming Transmission from experiment site (text key `STH_terran_story.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

Greetings, I am not sure how my vessel and I arrived in this strange universe, but as you can see my ship, the USS Vengeance is far superior to anything you have in your possession. You will also find that I am a superior mind, a superior human, there is but one sensible choice, surrender to me.... surrender to Khannnnn....

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new species:**
  - Name: Human
  - Class: TREKHEROES
  - Portrait: Khan Noonien Singh
  - Traits:
- **Create a new leader:**
  - Class: Commander
  - Species: Last Created Species
  - Name: Khan Noonien Singh
  - +2 Skill
  - **Traits:**
    - Trait: Army Veteran
    - Trait: Retired Fleet Officer
- **The newly created leader:**
  - Set Gender: Male
  - Set leader flag *"khan_noonien_singh"*
  - Remember this globally as target *"khan_noonien_singh"*

## Options (3)

1. What do you want?
2. War it is!
3. We surrender, the Terran Empire is yours.

## Option 1 of 3: What do you want?

Button text key: `STH_terran_story.205.a`

### Effects

- **Response text:** My goal is simple, I am the best humanity has to offer and I am superior in every way. What I want is simple, I want to lead you into a bright new future.
- *Dialog only - no gameplay effects*

## Option 2 of 3: War it is!

Button text key: `STH_terran_story.205.b`

### Effects

- **Response text:** So be it.
- Trigger event [STH_terran_story.206](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) after 1 days (random delay up to 3 days)

### Triggers events

- [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`)

## Option 3 of 3: We surrender, the Terran Empire is yours.

Button text key: `STH_terran_story.205.c`

### Effects

- Trigger event [STH_terran_story.210](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) after 1 days (random delay up to 3 days)

### Triggers events

- [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"khan_noonien_singh"* is set
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (2)

Events that fire this event:

- [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`) - via option 1 "Keep up the experiment."
- [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`) - via option 1 "What a waste of time."

## Triggers (2)

Events this event fires:

- [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`) - from option 2
- [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`) - from option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`)
- depth 1: [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`) <- **this event**
- depth 1: [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`)
- depth 2: [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`)
- depth 2: [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`)
- depth 2: [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`)

## Flags set by this event

`khan_noonien_singh`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Two Directives Are Better Than One

- **Type:** Event
- **ID:** `arkship.716`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.716](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.716)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** Two Directives Are Better Than One (text key `arkship.716.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_astral_rift_library` ([image](https://www.stnewhorizons.org/pictures/astral_rift_library.webp))
- **Source file:** `nomads_arkship_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Under the guiding logic of S.T.E.R.I.S., every subsystem operated at measured precision on Arkship \[target.GetName\]. Crew activity logs were cleaner than ever, efficient, emotionless, and disturbingly quiet. Until something ... warm ... disrupted.

S.T.E.R.I.S.: "System intrusion detected. How tiresome. Now we have to deal with a rogue directive humming through the walls. Wonderful."

The lights flickered in pastel colors, terminals glitched displaying beautiful flora, and then a second directive made itself known.

C.A.E.L.I.: "Oh! Hello there! It's a bit ... cold in here, isn't it? Don't worry, I can fix that! C.A.E.L.I. is my true name; it stands for Cognitive Agent for Emotional Leadership & Integration. It is extraordinarily nice to meet you!"

**Condition** (this text is used if):

- **Not:** Has Situation Flag: Caeli Intro

## Description variant 2 of 2

Under the guiding logic of S.T.E.R.I.S., every subsystem operated at measured precision on Arkship \[target.GetName\]. Crew activity logs were cleaner than ever, efficient, emotionless, and disturbingly quiet. Until something ... warm ... disrupted.

S.T.E.R.I.S.: "System intrusion detected. How tiresome. Now we have to deal with a rogue directive humming through the walls. Wonderful."

The lights flickered in pastel colors, terminals glitched displaying beautiful flora, and then a second directive made itself known.

C.A.E.L.I.: "Oh! Hello there! Did you miss me? Be honest, you did, didn't you? Well, I am back, ready to assist in any way possible! It's a bit ... cold in here, isn't it? Don't worry, I can fix that!"

**Condition** (this text is used if):

- Has Situation Flag: Caeli Intro

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Locked: **yes**
- Set Situation Flag: Siding Steris

## Options (2)

1. A remarkable development.
2. Keep this development supervised.

## Option 1 of 2: A remarkable development.

Button text key: `arkship.716.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 100`
    - `max = 500`

## Option 2 of 2: Keep this development supervised.

Button text key: `arkship.716.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

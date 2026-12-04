# Incoming Transmission - Doctor Antaak

- **Type:** Event
- **ID:** `STH_klingon_story.1000`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Transmission - Doctor Antaak (text key `STH_klingon_story.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[Root.GetRulerTitle\], my name is \[antaak.GetName\], a doctor attached to the Imperial Fleet. I would not wish to dishonour you with trivial matters, but I believe I have discovered an opportunity of enormous potential for the Klingon people.

Recently we have received news of genetically engineered Humans demonstrating strength and guile that surpass even the mightiest of Klingon warriors. We can NOT allow these aliens to hold an advantage over us.

With your permission I would like to conduct a series of experiments to reverse engineer their genetic enhancements, with the objective of applying them to our finest soldiers.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Global flag *"augmentVirusPossible"* is set
- Years passed: fewer than 150
- Country flag *"klingon_empire"* is set
- Has Established Contact: Event Target:United Earth
- **Not:** Country flag *"klingonAugmentsCrisis"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"klingonAugmentsCrisis"*
- **Create a new species:**
  - Name: Klingon
  - Class: TREKHEROES
  - Portrait: Antaak
  - **Traits:**
    - Trait: Brak'lul
    - Trait: Resilient
- Ensure Male Antaak: **yes**

## Options (4)

1. Very well, you may proceed.
2. This does not sound like an honourable venture.
3. What are the risks?
4. No, this is not the Klingon way.

## Option 1 of 4: Very well, you may proceed.

Button text key: `STH_klingon_story.1000.a`

### Effects

- **Response text:** The trials will begin shortly. Qapla'!
- ***Behind the scenes:***
  - Trigger event [STH_klingon_story.1002](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md) after 720 days (random delay up to 360 days)
  - **Begin event chain:**
    - Event Chain: Augmented Realities Chain
    - **Target:** ROOT

### Triggers events

- [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)

## Option 2 of 4: This does not sound like an honourable venture.

Button text key: `STH_klingon_story.1000.b`

### Effects

- **Response text:** While I admit the battlefield of science is a pale substitute to true combat between warriors, should we really risk the empire by neglecting it? The threat these genetically engineered aliens pose is real!
- *Dialog only - no gameplay effects*

## Option 3 of 4: What are the risks?

Button text key: `STH_klingon_story.1000.c`

### Effects

- **Response text:** The risks are substantial, though with your permission I would limit my trials to dishonoured criminals. Let them earn their honour back by serving the empire.
- *Dialog only - no gameplay effects*

## Option 4 of 4: No, this is not the Klingon way.

Button text key: `STH_klingon_story.1000.d`

### Effects

- **Response text:** Very well \[Root.GetRulerTitle\]. Qapla'...
- Trigger event [STH_klingon_story.1001](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) after 3600 days (random delay up to 360 days)

### Triggers events

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)

## Triggers (2)

Events this event fires:

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`) - from option 4
- [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`) <- **this event**
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `augmented_realities_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonAugmentProject`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (2):** [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`), [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1014.md) (`STH_klingon_story.1014`)

## Flags set by this event

`klingonAugmentsCrisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

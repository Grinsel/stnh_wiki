# Incoming Transmission - Doctor Antaak

- **Type:** Event
- **ID:** `STH_klingon_story.1003`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1003](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Transmission - Doctor Antaak (text key `STH_klingon_story.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[Root.GetRulerTitle\], our initial trials with Human Augment DNA have been successful. We are now ready to proceed to the next phase - experiments on live subjects.

The resources I have are adequate to the task, but the results may be improved if we could have access to more energy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "antaak" exists
- **Otherwise:**
  - **Create a new species:**
    - Name: Klingon
    - Class: TREKHEROES
    - Portrait: Antaak
    - **Traits:**
      - Trait: Brak'lul
      - Trait: Resilient
  - Ensure Male Antaak: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The star system:**
      - **Not:** Is the same as The root scope -> The capital planet
  - Remember this as target *"augmentTestColony"*

## Options (3)

1. Proceed with your original energy budget.
2. Proceed with the extra energy.
3. The risk is too great. Halt the trials.

## Option 1 of 3: Proceed with your original energy budget.

Button text key: `STH_klingon_story.1003.a`

### Effects

- **Response text:** Understood. Qapla'.
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: Research Human Augment DNA
    - Location: Event Target:AugmentTestColony
    - Owner: Root
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Randomly choose one of:**
      - **10:**
        - Trigger event [STH_klingon_story.1005](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md)
      - **10:**
        - Trigger event [STH_klingon_story.1006](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md)

### Triggers events

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)

## Option 2 of 3: Proceed with the extra energy.

Button text key: `STH_klingon_story.1003.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200

### Effects

- **Response text:** Thank you \[Root.GetRulerTitle\]. Qapla'!
- Medium Fixed Energy Cost: **yes**
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: Research Human Augment DNA
    - Location: Event Target:AugmentTestColony
    - Owner: Root
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Randomly choose one of:**
      - **5:**
        - Trigger event [STH_klingon_story.1005](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md)
      - **15:**
        - Trigger event [STH_klingon_story.1006](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md)

### Triggers events

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)

## Option 3 of 3: The risk is too great. Halt the trials.

Button text key: `STH_klingon_story.1003.c`

### Effects

- **Response text:** But \[Root.GetRulerTitle\], we were so close! Very well...

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`) - from option 1, option 2
- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`) - from option 1, option 2

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`) <- **this event**
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

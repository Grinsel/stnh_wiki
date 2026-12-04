# The avatar of V'Ger

- **Type:** Event
- **ID:** `STH_federation_story.3011`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3011](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3011)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The avatar of V'Ger (text key `STH_federation_story.3011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `vger_room` ([image](https://www.stnewhorizons.org/pictures/vger_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

I AM THE AVATAR OF THE V'GER... THE PRIMARY MISSION IS TO LEARN ALL THAT IS LEARNABLE AND RETURN THAT KNOWLEDGE TO CREATOR.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"vger_scientist"* is set
    - Remember this as target *"vger_scientist"*

## Options (6)

1. Why have you come to Earth?
2. Humanity created you? How can that be?
3. Has Voyager 6 returned home after all these years?
4. Attempt to convince V'Ger that the quest for knowledge is never complete.
5. \[vger_scientist.GetName\] offers to merge with V'Ger to complete it's mission.
6. We must destroy V'Ger now!

## Option 1 of 6: Why have you come to Earth?

Button text key: `STH_federation_story.3011.a`

### Effects

- **Response text:** I MUST RETURN THE KNOWLEDGE TO CREATOR AND CLEAR IT OF INFESTATION.
- *Dialog only - no gameplay effects*
- **Set Timed Fleet Flag:**
  - Flag: Vger Response 1
  - `days = 5`

### Flags set

`vger_response_1`

## Option 2 of 6: Humanity created you? How can that be?

Button text key: `STH_federation_story.3011.b`

### Requires

The option can only be picked if:

- Fleet flag *"vger_response_1"* is set

### Effects

- **Response text:** The crew notice a plaque attached to the core of the machine. The letters V G E R are all that remain legible. Could this be the lost Voyager 6 probe?
- *Dialog only - no gameplay effects*
- **Set Timed Fleet Flag:**
  - Flag: Vger Response 2
  - `days = 5`

### Flags set

`vger_response_2`

## Option 3 of 6: Has Voyager 6 returned home after all these years?

Button text key: `STH_federation_story.3011.c`

### Requires

The option can only be picked if:

- Fleet flag *"vger_response_1"* is set

### Effects

- **Response text:** The avatar explains to the crew that Voyager 6 was found by a race of machines who set its primary objective to gather information and return it to its creator. It appears V'Ger is now following that command literally.
- *Dialog only - no gameplay effects*
- **Set Timed Fleet Flag:**
  - Flag: Vger Response 3
  - `days = 5`

### Flags set

`vger_response_3`

## Option 4 of 6: Attempt to convince V'Ger that the quest for knowledge is never complete.

Button text key: `STH_federation_story.3011.d`

### Requires

The option can only be picked if:

- Fleet flag *"vger_response_3"* is set

### Effects

- Set Event Locked: **no**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - **Any one of:**
            - Is Hero: **yes**
            - Has Total Skill: at least 4
            - Leader flag *"jamesKirk"* is set
      - **The owner:**
        - Trigger event [STH_federation_story.3013](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) after 1 days
    - **10:**
      - **Modifier:**
        - `factor = 2`
        - Fleet flag *"vger_no_scientist"* is set
        - **The leader:**
          - Has Total Skill: at most 2
      - **The owner:**
        - Trigger event [STH_federation_story.3016](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) after 2 days

### Triggers events

- [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`)
- [V'Ger turns hostile!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) (`STH_federation_story.3016`)

## Option 5 of 6: \[vger_scientist.GetName\] offers to merge with V'Ger to complete it's mission.

Button text key: `STH_federation_story.3011.e`

### Requires

The option can only be picked if:

- Fleet flag *"vger_response_3"* is set

### Shows if

The option is only shown if:

- **Not:** Fleet flag *"vger_no_scientist"* is set

### Effects

- Set Event Locked: **no**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_federation_story.3017](https://www.stnewhorizons.org/ai/events/STH_federation_story.3017.md) after 3 days

### Triggers events

- [V'Ger and \[vger_scientist.GetName\] vanish!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3017.md) (`STH_federation_story.3017`)

## Option 6 of 6: We must destroy V'Ger now!

Button text key: `STH_federation_story.3011.f`

### Requires

The option can only be picked if:

- Fleet flag *"vger_response_3"* is set

### Shows if

The option is only shown if:

- **Not:** Fleet flag *"vger_no_scientist"* is set

### Effects

- Set Event Locked: **no**
- **The owner:**
  - Trigger event [STH_federation_story.3012](https://www.stnewhorizons.org/ai/events/STH_federation_story.3012.md)

### Triggers events

- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3012.md) (`STH_federation_story.3012`)

## Triggered By (1)

Events that fire this event:

- [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`) - via option 1 "Head inside the main chamber of V'Ger."

## Triggers (4)

Events this event fires:

- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3012.md) (`STH_federation_story.3012`) - from option 6
- [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`) - from option 4
- [V'Ger turns hostile!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) (`STH_federation_story.3016`) - from option 4
- [V'Ger and \[vger_scientist.GetName\] vanish!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3017.md) (`STH_federation_story.3017`) - from option 5

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- depth 8: [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`) <- **this event**

## Flags set by this event

`vger_response_1`, `vger_response_2`, `vger_response_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

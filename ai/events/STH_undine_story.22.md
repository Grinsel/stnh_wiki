# Incoming message

- **Type:** Event
- **ID:** `STH_undine_story.22`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.22](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Incoming message (text key `STH_undine_story.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

So Undine fools, you have found us, it matters not for we have mastered much new technology and powers since freed from your oppressive and narrow minded ways.

**Condition** (this text is used if):

- Country flag *"undine_rebels_1"* is set

## Description variant 2 of 2

Did you think your clumsy attempts to find us would go unnoticed? We will no longer be afraid of you and we launch attacks against you. There can only be one master of the Fluidic Realm.

**Condition** (this text is used if):

- Country flag *"undine_rebels_2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"andine_illuminatus"* is set
  - Remember this as target *"undine_rebels"*
  - **Establish Contact:**
    - Who: ROOT
  - Establish Communications: Root.Owner

## Options (4)

1. Who are the Andine?
2. Submit and rejoin the Undine.
3. Then it is war!
4. Now we declare war!

## Option 1 of 4: Who are the Andine?

Button text key: `STH_undine_story.22.a`

### Effects

- **Response text:** We are the illuminated, the enlightened, having shed your fascination with biological perfection we have focused on mastering our minds.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Submit and rejoin the Undine.

Button text key: `STH_undine_story.22.b`

### Effects

- **Response text:** We will never return to the old ways, we would rather die.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Then it is war!

Button text key: `STH_undine_story.22.c`

### Shows if

The option is only shown if:

- Country flag *"undine_rebels_1"* is set

### Effects

- **Response text:** We shall be victorious.
- **Add Casus Belli:**
  - Type: Cb Undine Purge Fluidic
  - Who: Event Target:Undine Rebels
  - `days = 600`
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.23](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) after 5 days
- Establish Communications No Message: Event Target:Undine Rebels

### Triggers events

- [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)

## Option 4 of 4: Now we declare war!

Button text key: `STH_undine_story.22.d`

### Shows if

The option is only shown if:

- Country flag *"undine_rebels_2"* is set

### Effects

- **Response text:** We will defeat you.
- **Add Casus Belli:**
  - Type: Cb Undine Purge Fluidic
  - Who: Event Target:Undine Rebels
  - `days = 600`
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.31](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) after 3 days (random delay up to 2 days)
- Establish Communications No Message: Event Target:Undine Rebels

### Triggers events

- [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)

## Triggered By (2)

Events that fire this event:

- [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`) - via option 1 "Prepare our warriors."
- [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`) - via option 1 "The Weak Shall Perish"

## Triggers (2)

Events this event fires:

- [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`) - from option 3
- [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`)
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`) <- **this event**
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`)
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

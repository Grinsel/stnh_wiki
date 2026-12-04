# Communication from Gomtuu

- **Type:** Event
- **ID:** `STH_undine_story.2003`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2003](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Communication from Gomtuu (text key `STH_undine_story.2003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:gomtuu_final_location`
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

\<\< Psychic Message \>\> Greetings, I am Gomtuu, I travel the interdimensional realms seeking knowledge and experiences. I am returning to my mate, who I have not seen in many thousands of years. I greet you with peaceful intentions. \<\< Psychic Message \>\>

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"undine_gomtuu_leader"* is set
  - Remember this as target *"gomtuu_undine"*

## Options (4)

1. Why do you tresspass in our domain?
2. What do you want?
3. Tell us more.
4. Close communications.

## Option 1 of 4: Why do you tresspass in our domain?

Button text key: `STH_undine_story.2003.a`

### Effects

- **Response text:** I travel as the solar winds take me and they have taken me here.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What do you want?

Button text key: `STH_undine_story.2003.b`

### Effects

- **Response text:** Only to return to my mate, he waits for me in another realm, it has been too long since we were together. He stayed to host an organic crew whilst I travelled afar.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Tell us more.

Button text key: `STH_undine_story.2003.c`

### Effects

- **Response text:** I have seen and learnt much about these worlds and experienced a great many things.
- *Dialog only - no gameplay effects*

## Option 4 of 4: Close communications.

Button text key: `STH_undine_story.2003.d`

### Effects

- Trigger event [STH_undine_story.2004](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md)

### Triggers events

- [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`)

## Triggered By (1)

Events that fire this event:

- [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`) - via option 1 "Speak with the beast."

## Triggers (1)

Events this event fires:

- [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`) - from option 4

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`)
- depth 1: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`) <- **this event**
- depth 2: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`)
- depth 3: [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`)
- depth 3: [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

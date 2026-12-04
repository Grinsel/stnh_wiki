# Communication from Gomtuu

- **Type:** Event
- **ID:** `STH_gomtuu.10`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.10](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Communication from Gomtuu (text key `STH_gomtuu.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:gomtuu_final_location`
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

The creature, who identifies itself as 'Gomtuu' gently takes control of \[gomtuu_leader.GetName\] and explains that it has telepathic powers and will need to communicate via our leader. It invites us to ask questions.

## Options (7)

1. Greetings from the \[Root.GetName\], tell us about yourself.
2. What are you doing in this system?
3. We demand to know what you are doing in our space!
4. How long have you existed?
5. Did you have an original crew?
6. Why did you allow us to find you now?
7. Can we help you?

## Option 1 of 7: Greetings from the \[Root.GetName\], tell us about yourself.

Button text key: `STH_gomtuu.10.a`

### Effects

- **Response text:** I am Gomtuu and I have been travelling this Galaxy for many years, I once had a crew much like you, but sadly they are long dead.
- *Dialog only - no gameplay effects*

## Option 2 of 7: What are you doing in this system?

Button text key: `STH_gomtuu.10.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** My crew died many thousands of years ago and I have been travelling alone, I grow tired of this loneliness and now seek an end to this life.
- *Dialog only - no gameplay effects*

## Option 3 of 7: We demand to know what you are doing in our space!

Button text key: `STH_gomtuu.10.c`

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic
- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** I go as and where I please since before your species crawled from the seas of your planet. I am here to move on from this life.
- *Dialog only - no gameplay effects*

## Option 4 of 7: How long have you existed?

Button text key: `STH_gomtuu.10.d`

### Effects

- **Response text:** I am thousands of years old, and lonely, since losing my original crew to a radioactive explosion. I have wandered for millennia, until now.
- *Dialog only - no gameplay effects*

## Option 5 of 7: Did you have an original crew?

Button text key: `STH_gomtuu.10.e`

### Effects

- **Response text:** I was once manned by a crew until an explosion in space generated a lethal form of radiation that penetrated my hull. To my great sorrow none of my crew survived.
- *Dialog only - no gameplay effects*

## Option 6 of 7: Why did you allow us to find you now?

Button text key: `STH_gomtuu.10.f`

### Shows if

The option is only shown if:

- **Not:** Country flag *"sth_gomtuu_injured"* is set

### Effects

- **Response text:** Before Gomtuu can respond...
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.11](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) after 1 days

### Triggers events

- [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)

## Option 7 of 7: Can we help you?

Button text key: `STH_gomtuu.10.g`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_injured"* is set

### Effects

- **Response text:** Before Gomtuu can respond...
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.11](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) after 1 days

### Triggers events

- [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)

## Triggered By (2)

Events that fire this event:

- [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`) - via option 1 "We should talk."
- [Tin Man found injured](https://www.stnewhorizons.org/ai/events/STH_gomtuu.9.md) (`STH_gomtuu.9`) - via option 1 "Make contact with the creature."

## Triggers (1)

Events this event fires:

- [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`) - from option 6, option 7

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

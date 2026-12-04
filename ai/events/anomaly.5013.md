# Revolutionary Front

- **Type:** Event
- **ID:** `anomaly.5013`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5013](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Revolutionary Front (text key `anomaly.5013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Greetings from the New Baldarak Revolutionary Front!

We have thrown off the yoke of oppression and are at last free from the tyranny of Baldarak! We have no quarrel with you, \[Root.Owner.GetSpeciesName\], as long as you refrain from aiding the Baldarak imperialists in their inevitable attempt to crush our revolution.

You could help us take the fight to our enemies, however... would you be willing to deliver one of our commando units to Baldarak?

## Options (3)

1. Tell us what you have planned.
2. We will deliver your soldiers.
3. We are not getting involved in your internal dispute.

## Option 1 of 3: Tell us what you have planned.

Button text key: `anomaly.5013.a`

### Effects

- **Response text:** We want to infiltrate Baldarak with one of our elite commando units. They will then incite a popular uprising against the decadent elite that lords over our people. After the tyrants have been deposed, all Dathnak will at last know what it is to have true freedom. A straightforward plan if ever there was one, \[Root.Owner.GetSpeciesName\].
- *Dialog only - no gameplay effects*

## Option 2 of 3: We will deliver your soldiers.

Button text key: `anomaly.5013.b`

### Effects

- **Response text:** Really?! You will? You are a true friend of the revolution, \[Root.Owner.GetSpeciesName\]! Let me get the team together!
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baldarak
  - **Enable special project:**
    - Name: Infiltrate Commando Unit
    - Location: This
    - Owner: Root

## Option 3 of 3: We are not getting involved in your internal dispute.

Button text key: `anomaly.5013.c`

### Effects

- **Response text:** Of course you're not! We wouldn't want the revolution to spread to the oppressed masses in YOUR tyrannical empire. Can't have that!
- ***Behind the scenes:***
  - Trigger event [anomaly.5014](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) after 35 days (random delay up to 40 days)

### Triggers events

- [Baldarak Responds](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) (`anomaly.5014`)

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`) - via option 1 "Open a channel to the planet."

## Triggers (1)

Events this event fires:

- [Baldarak Responds](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) (`anomaly.5014`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`)
- depth 1: [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`) <- **this event**
- depth 2: [Baldarak Responds](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) (`anomaly.5014`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

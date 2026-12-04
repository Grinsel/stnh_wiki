# Gas Giant Transmission

- **Type:** Event
- **ID:** `anomaly.5003`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5003](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gas Giant Transmission (text key `anomaly.5003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Finally! Well met, spacefarer! We are the Dathnak, and the planet you are orbiting is Tollok Rong - our ancestral home. It is always riveting to meet a solid, even if our last encounter with your kind was somewhat... problematic.

You have no doubt detected the radiation surges coming from our atmosphere. Tollok Rong is dying, and our species will perish unless we find a new home. We have identified a planet that would suit our physiology, but we have no means to get there. Sadly, our non-corporeal nature means we don't have much in the way of industry or technology. Will you help us?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"MyCountry"*

## Options (5)

1. If you have no technology, how are we speaking?
2. What happened to your planet?
3. You want us to transport your entire species to another planet?
4. We will help you relocate.
5. Sorry. It would be too much of a hassle.

## Option 1 of 5: If you have no technology, how are we speaking?

Button text key: `anomaly.5003.a`

### Effects

- **Response text:** Ah, but you are not the first solid to pay us a visit! Another spacefarer graciously donated a small subspace transmitter and a scanner array to us 2.9 million solar cycles ago. They had been designed to be compatible with our physiology. One of the more positive encounters we've had with your kind.
- *Dialog only - no gameplay effects*

## Option 2 of 5: What happened to your planet?

Button text key: `anomaly.5003.b`

### Effects

- **Response text:** Well, the last time solids visited us a few thousand cycles ago, things didn't go very well. They wanted us to embrace their religion, we refused and this triggered some kind of genocidal reaction. Completely unwarranted! Before we knew what was happening, they maneuvered their fleet into orbit and unleashed a massive bombardment.
- *Dialog only - no gameplay effects*

## Option 3 of 5: You want us to transport your entire species to another planet?

Button text key: `anomaly.5003.c`

### Effects

- **Response text:** Yes! And hopefully soon! Don't worry, there aren't too many of us. Most Dathnak died when our planet was bombarded, and those who survived retreated deeper into the atmosphere. Communication with the surface is difficult here, and the radiation is spreading. We don't have much time!
- *Dialog only - no gameplay effects*

## Option 4 of 5: We will help you relocate.

Button text key: `anomaly.5003.d`

### Effects

- **Response text:** Excellent! I knew we could count on you. The coordinates of our new home have been forwarded. You must promise not to let your own colonists claim this alluring world before we get there, no matter how strong the temptation!
- **Closest System:**
  - **Where:**
    - **Any one of:**
      - Has no owner
      - **The owner:**
        - Is the same as The root scope
    - **Any System Planet:**
      - Planet class is **Class J (Gas Giant)**
  - +1 Min Steps
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class J (Gas Giant)**
    - ***Behind the scenes:***
      - Set Carrier Flag: Baldarak
      - Remember this as target *"baldarak_planet"*
      - Clear Deposits: **yes**
    - **Enable special project:**
      - Name: Dathnak Relocation
      - Location: This
      - Owner: Root

## Option 5 of 5: Sorry. It would be too much of a hassle.

Button text key: `anomaly.5003.e`

### Effects

- **Response text:** I knew it! I warned the others that solids are incapable of feeling compassion, but they insisted on making this humiliating plea. I know you for what you are - a plague on this galaxy! One day it will be inherited by beings such as us, and there shall be a reckoning. Mark my words. The age of solids will be over! The time of the gaseous life form shall come!

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`) - via option 1 "On screen."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`) <- **this event**
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Message

- **Type:** Event
- **ID:** `colony.76`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.76](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.76)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Message (text key `colony.76.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `colony_events.txt`

## Description

Surfacer. We tried to be good neighbors, but it has become clear that you have no intention of treating us with the respect our glorious civilization deserves.

Our emperor has thus decreed that we must claim this entire world for ourselves, as is our right. We shall drive you back to the stars from whence you came!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"subterranean_nation"* is set
    - Country type is **Adversary**
  - Remember this as target *"subterranean_nation"*

## Options (1)

1. That's not good.

## Option 1 of 1: That's not good.

Button text key: `colony.76.a`

### Effects

- **FROM:**
  - Remove modifier **"Subterranean Civilization"**
- ***Behind the scenes:***
  - **FROM:**
    - **Carrier Event:**
      - Id: Colony.54
      - `days = 35`
      - +40

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

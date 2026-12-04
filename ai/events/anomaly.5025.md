# Baldarak Science Academy

- **Type:** Event
- **ID:** `anomaly.5025`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5025](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Baldarak Science Academy (text key `anomaly.5025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

\[Root.Owner.GetSpeciesNamePlural\]! I have been asked to approach you on behalf of the Baldarak Science Academy. Although we Dathnak don't possess much in the way of technology, we are certainly capable of higher reasoning!

A few of our think tanks have spent the last several years studying theoretical physics, and we would like to share their findings. Perhaps the data will be of some use to you in the empire building activities you solids are so fond of.

## Trigger Conditions

The event can only fire if:

- Country flag *"new_baldarak_settled"* is set
- **None of these:**
  - Country flag *"new_baldarak_contact_lost"* is set
  - Country flag *"baldarak_science_academy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"baldarak_science_academy"*

## Options (1)

1. Most kind.

## Option 1 of 1: Most kind.

Button text key: `anomaly.5025.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`

## Flags set by this event

`baldarak_science_academy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

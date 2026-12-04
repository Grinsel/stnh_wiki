# New Baldarak Announcement

- **Type:** Event
- **ID:** `anomaly.5023`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5023](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** New Baldarak Announcement (text key `anomaly.5022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

This is General Paltanak, military governor of New Baldarak. I wish to address unsubstantiated reports claiming there has been a resurgence in rebel activity on this world. Let me tell you now that nothing could be further from the truth.

This planet has been fully pacified, and all subversive terrorist elements have been fully rooted out. Its citizens are once again productive members of the greater Dathnak nation.

Paltanak out.

## Trigger Conditions

The event can only fire if:

- Country flag *"new_baldarak_occupation_2"* is set
- **Not:** Country flag *"new_baldarak_occupation_3"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"new_baldarak_occupation_3"*

## Options (2)

1. Interesting.
2. Enough. Block all future transmissions from these creatures.

## Option 1 of 2: Interesting.

Button text key: `INTERESTING`

## Option 2 of 2: Enough. Block all future transmissions from these creatures.

Button text key: `anomaly.5017.b`

## Flags set by this event

`new_baldarak_occupation_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

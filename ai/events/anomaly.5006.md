# Incoming Transmission

- **Type:** Event
- **ID:** `anomaly.5006`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5006](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

We are forever in your debt! This planet has exceeded our expectations. For the first time in generations, our young can frolic in the upper atmosphere without starting to glow.

We have decided to call our new home Baldarak after your species. Future generations of Dathnak shall always know the name of their saviors!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"baldarak_settled"*

## Options (3)

1. Baldarak? We are \[Root.GetSpeciesNamePlural\]...
2. Baldarak? That is an excellent name!
3. Good luck with your new home.

## Option 1 of 3: Baldarak? We are \[Root.GetSpeciesNamePlural\]...

Button text key: `anomaly.5006.a`

### Shows if

The option is only shown if:

- **The species:**
  - **Not:** Is Species: Baldarak

### Effects

- **Response text:** Really? I could have sworn... apologies, but it can be difficult to tell you solids apart. I'm afraid it's too late to change the name now. It has a nice ring to it, though, don't you think?
- *Dialog only - no gameplay effects*

## Option 2 of 3: Baldarak? That is an excellent name!

Button text key: `anomaly.5006.a.2`

### Shows if

The option is only shown if:

- **The species:**
  - Is Species: Baldarak

### Effects

- **Response text:** It has such a nice ring to it, doesn't it? We're quite lucky to have been rescued by such phonetically pleasing solids!
- *Dialog only - no gameplay effects*

## Option 3 of 3: Good luck with your new home.

Button text key: `anomaly.5006.b`

### Effects

- **Response text:** Thank you again, dear friends! May the atmospheric currents always keep you aloft!

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5004.md) (`anomaly.5004`) - via option 1 "Hail them."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5004.md) (`anomaly.5004`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5004.md) (`anomaly.5004`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5006.md) (`anomaly.5006`) <- **this event**

## Flags set by this event

`baldarak_settled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

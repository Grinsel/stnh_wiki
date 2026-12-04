# \[Root.GetSpeciesAdj\] Captives

- **Type:** Event
- **ID:** `anomaly.3096`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3096](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3096)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[Root.GetSpeciesAdj\] Captives (text key `anomaly.3096.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Hello again, \[Root.GetRulerTitle\]. I take it \[Root.GetSpeciesAdj\] ships are the cause of all this commotion?

Our hosts seem about ready to leave their posts. Boarding this place would probably end badly for everyone involved, but... If you attack the base directly, I think we can make a break for one of the lifeboats.

Please try not to blow us up on our way out!

## Options (1)

1. Very well.

## Option 1 of 1: Very well.

Button text key: `anomaly.3096.a`

### Effects

- ***Behind the scenes:***
  - Remove Point Of Interest: Ransomeer Poi

## Triggered By (1)

Events that fire this event:

- [The Ransomeers: Best Laid Plans](https://www.stnewhorizons.org/ai/events/anomaly.3095.md) (`anomaly.3095`) - via option 1 "Open comms. The captives need to be ready."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Ransomeers: Best Laid Plans](https://www.stnewhorizons.org/ai/events/anomaly.3095.md) (`anomaly.3095`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Best Laid Plans](https://www.stnewhorizons.org/ai/events/anomaly.3095.md) (`anomaly.3095`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3096.md) (`anomaly.3096`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

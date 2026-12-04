# \[Root.GetSpeciesAdj\] Captives

- **Type:** Event
- **ID:** `anomaly.3092`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3092](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3092)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[Root.GetSpeciesAdj\] Captives (text key `anomaly.3092.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

He- hello? This is the captain of the Luxion, a \[Root.GetSpeciesAdj\] civilian transport.

Uh, former captain. The Luxion is gone. We were boarded by pirates and taken captive before they blew up the ship.

## Options (3)

1. Who captured you?
2. We will not rescue you.
3. We will rescue you.

## Option 1 of 3: Who captured you?

Button text key: `anomaly.3092.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** They, I- I think they call themselves the ransomers? The Ransomeers? At any rate they're a vile bunch, we'd all be dead already if they didn't think they could get something for us from the \[Root.GetName\]. I've overhead them discussing their demands...

## Option 2 of 3: We will not rescue you.

Button text key: `anomaly.3092.b`

### Effects

- Trigger event [anomaly.3093](https://www.stnewhorizons.org/ai/events/anomaly.3093.md)

### Triggers events

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3093.md) (`anomaly.3093`)

## Option 3 of 3: We will rescue you.

Button text key: `anomaly.3092.c`

### Effects

- Trigger event [anomaly.3094](https://www.stnewhorizons.org/ai/events/anomaly.3094.md)

### Triggers events

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3094.md) (`anomaly.3094`)

## Triggered By (1)

Events that fire this event:

- [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`) - via option 1 "\[Root.Owner.GetSpeciesAdj\] authorities. Identify yourselves."

## Triggers (2)

Events this event fires:

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3093.md) (`anomaly.3093`) - from option 2
- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3094.md) (`anomaly.3094`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`) <- **this event**
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3093.md) (`anomaly.3093`)
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3094.md) (`anomaly.3094`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

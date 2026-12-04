# Closing the Loop

- **Type:** Event
- **ID:** `anomaly.6870`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.6870](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.6870)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Closing the Loop (text key `anomaly.6870.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_wormhole` ([image](https://www.stnewhorizons.org/pictures/wormhole.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

After years of uneasy development, a rip in the fabric of space has appeared above \[Root.Capital.GetName\]. Unnervingly this is the exact date as indicated in the strange instructions we received a decade ago. There is only one thing to do: send the documents we received back into the tear and close the loop.

## Options (1)

1. Let our past selves deal with this.

## Option 1 of 1: Let our past selves deal with this.

Button text key: `anomaly.6870.a`

### Effects

- Remove modifier **"Unexplained Insights"**
- Apply modifier **"Closed Loop"** for 10 years

## Triggered By (1)

Events that fire this event:

- [Express Mail](https://www.stnewhorizons.org/ai/events/anomaly.6865.md) (`anomaly.6865`) - via option 1 "Send the notes back to \[Owner.Capital.GetName\]."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Express Mail](https://www.stnewhorizons.org/ai/events/anomaly.6865.md) (`anomaly.6865`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Express Mail](https://www.stnewhorizons.org/ai/events/anomaly.6865.md) (`anomaly.6865`)
- depth 1: [Closing the Loop](https://www.stnewhorizons.org/ai/events/anomaly.6870.md) (`anomaly.6870`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

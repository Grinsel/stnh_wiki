# A Whiff of Something

- **Type:** Event
- **ID:** `anomaly.250`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.250](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.250)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** A Whiff of Something (text key `anomaly.250.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The \[Root.GetName\] has recovered an elongated metal box from the surface of \[From.GetName\]. Clusters of small perforations on five sides lead Science Officer \[Root.GetLeaderName\] to believe it is not a container, but some sort of aerosol dispersal device. Initial tests seem to confirm their suspicions as trace aromatics still emanate from the object.

A Special Project has been issued to confirm whether this might be an information-carrying device constructed by some alien race communicating primarily through the secretion and reception of atmosphere-borne chemical compounds; smells.

## Options (1)

1. Malodorous.

## Option 1 of 1: Malodorous.

Button text key: `anomaly.250.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The source:**
  - **Enable special project:**
    - Name: Olfactory Study
    - Location: This
    - Owner: Root

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [A Whiff of Something](https://www.stnewhorizons.org/ai/events/anomaly.250.md) (`anomaly.250`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Ransomeers: Smoke and Ashes

- **Type:** Event
- **ID:** `anomaly.3104`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3104](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Smoke and Ashes (text key `anomaly.3104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The kidnapped \[Root.GetSpeciesNamePlural\] never made it off the pirate base. We are unable to determine exactly where they met their end - if the lifeboat failed to launch, or if they never made it out of their holding cell - but fact remains that they are dead.

The \[Root.GetSpeciesAdj\] people are sure to appreciate the swift actions undertaken by the \[Root.GetRulerTitle\] of the \[Root.GetName\], but they are also unlikely to soon forget this tragedy.

## Options (1)

1. Indeed...

## Option 1 of 1: Indeed...

Button text key: `anomaly.3104.a`

### Effects

- End event chain: *"ransomeer_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`
- Apply modifier **"Failed Savior"** for 1800 days

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`) - via option 2 "..."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`)
- depth 1: [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`)
- depth 2: [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`)
- depth 2: [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

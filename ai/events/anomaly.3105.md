# The Ransomeers: All's Well?

- **Type:** Event
- **ID:** `anomaly.3105`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3105](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: All's Well? (text key `anomaly.3105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

With the crew of the Luxion safely on their way back to \[Root.Capital.GetName\], disaster has been averted. The \[Root.GetAdj\] people are sure to glory in the decisive actions of the \[Root.GetName\]'s \[Root.GetRulerTitle\].

The situation with the kidnapping Ransomeer pirates, as well as the pirate band itself, has come to an end. Some questions remain, mainly relating to the much larger piratical navy the captives claim to have seen through portholes shortly after their capture. But, considering the circumstances, it can safely be assumed that the threat appeared to be much greater than it actually was.

The Ransomeers are over and done with.

## Options (1)

1. I wonder...

## Option 1 of 1: I wonder...

Button text key: `anomaly.3105.a`

### Effects

- End event chain: *"ransomeer_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 12`
  - `min = 80`
  - `max = 175`
- Apply modifier **"Savior"** for 3600 days

## Triggered By (1)

Events that fire this event:

- [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`) - via option 1 "Welcome home, jailbreakers."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`)
- depth 1: [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`)
- depth 2: [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`) <- **this event**
- depth 2: [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

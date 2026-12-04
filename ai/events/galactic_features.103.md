# Alien Proto-Civilization Encountered

- **Type:** Event
- **ID:** `galactic_features.103`
- **Listed in:** [Events > galactic_features](https://www.stnewhorizons.org/ai/events/groups/galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=galactic_features&selectedEvent=galactic_features.103](https://www.stnewhorizons.org/events.html?namespace=galactic_features&selectedEvent=galactic_features.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `galactic_features` (faction: generic, category: misc, 3 events)
- **Title:** Alien Proto-Civilization Encountered (text key `preftl.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `galactic_features_events.txt`

## Description

\[From.From.GetName\] is home to a mammalian civilization currently in an Early Space Age. The orbital space around the planet is cluttered with primitive satellites, and the natives seem to have already launched several manned missions to Sol IIIa. A number of small sublight exploration probes have been detected on outbound trajectories towards other bodies within the system.

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Triggered By (1)

Events that fire this event:

- [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

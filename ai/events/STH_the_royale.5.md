# Contact with the ship re-established

- **Type:** Event
- **ID:** `STH_the_royale.5`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.5](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** Contact with the ship re-established (text key `STH_the_royale.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_spectral_analysis` ([image](https://www.stnewhorizons.org/pictures/spectral_analysis.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

With the team still trying to establish the general story of the book, a signal arrives from the \[Root.GetName\] indicating that they have managed to overcome the communications block. The ship crew informs the away team of the possibility to try and transport them away from the structure, but also warns that because of all the interference, it might prove to be risky.

In the meantime the translation crew has also finished an early approximation of what the handwritten note contains. It says roughly that the dead human was kidnapped by some other unknown aliens that then brought him here and constructed this artificial environment for him using the book as an instruction manual about human culture and way of life.

So now an opportunity presents itself, as we could stay awhile inside the structure and learn all we can about the artificially created environment through the translation of the notes and observing. And even find a natural way to exit the environment. Alternatively, we could just try to beam out now.

## Options (2)

1. Stay and study the artificial environment.
2. Try to beam out from the structure.

## Option 1 of 2: Stay and study the artificial environment.

Button text key: `STH_the_royale.5.a`

### Effects

- Trigger event [STH_the_royale.6](https://www.stnewhorizons.org/ai/events/STH_the_royale.6.md) after 25 days

### Triggers events

- [Foreign investors](https://www.stnewhorizons.org/ai/events/STH_the_royale.6.md) (`STH_the_royale.6`)

## Option 2 of 2: Try to beam out from the structure.

Button text key: `STH_the_royale.5.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_the_royale.9](https://www.stnewhorizons.org/ai/events/STH_the_royale.9.md) after 5 days
    - **40:**
      - **Modifier:**
        - `factor = 0.2`
        - **Target "the royal leader":**
          - Is Heroic Leader: OR Has trait **Hero**
      - Trigger event [STH_the_royale.10](https://www.stnewhorizons.org/ai/events/STH_the_royale.10.md) after 5 days

### Triggers events

- [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.9.md) (`STH_the_royale.9`)
- [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.10.md) (`STH_the_royale.10`)

## Triggered By (1)

Events that fire this event:

- [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`) - via option 1 "Examine the note and the book."

## Triggers (3)

Events this event fires:

- [Foreign investors](https://www.stnewhorizons.org/ai/events/STH_the_royale.6.md) (`STH_the_royale.6`) - from option 1
- [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.9.md) (`STH_the_royale.9`) - from option 2
- [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.10.md) (`STH_the_royale.10`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.4.md) (`STH_the_royale.4`)
- depth 4: [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.5.md) (`STH_the_royale.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

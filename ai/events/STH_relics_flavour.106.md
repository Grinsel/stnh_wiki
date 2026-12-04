# Reading Rules of Acquisition

- **Type:** Event
- **ID:** `STH_relics_flavour.106`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.106](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Reading Rules of Acquisition (text key `STH_relics_flavour.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiTongo` ([image](https://www.stnewhorizons.org/pictures/ferengiTongo.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Our study of the ancient Rules of Acquisitions that have formed the basis for our civilisation for centuries has finally bore fruit. Our guiding principles should focus on ensuring that we can expand our research and development throughout the \[From.GetName\]. With enough research our businesses can maintain their edge. The Great Material River will provide for us.

## Options (1)

1. Rule 74. Knowledge equals Profit.

## Option 1 of 1: Rule 74. Knowledge equals Profit.

Button text key: `STH_relics_flavour.106.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **5:**
      - **The owner:**
        - **Small Scaling Research Reward:**
          - Research Type: Physics Research
    - **5:**
      - **The owner:**
        - **Small Scaling Research Reward:**
          - Research Type: Society Research
    - **5:**
      - **The owner:**
        - **Small Scaling Research Reward:**
          - Research Type: Engineering Research

## Triggered By (1)

Events that fire this event:

- [`STH_relics_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_relics_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.100.md)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.101.md) (`STH_relics_flavour.101`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.102.md) (`STH_relics_flavour.102`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.103.md) (`STH_relics_flavour.103`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.104.md) (`STH_relics_flavour.104`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.105.md) (`STH_relics_flavour.105`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.106.md) (`STH_relics_flavour.106`) <- **this event**
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.107.md) (`STH_relics_flavour.107`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

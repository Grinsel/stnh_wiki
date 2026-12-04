# Reading Rules of Acquisition

- **Type:** Event
- **ID:** `STH_relic_hunters.206`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.206](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Reading Rules of Acquisition (text key `STH_relic_hunters.206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiTongo` ([image](https://www.stnewhorizons.org/pictures/ferengiTongo.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

Our study of the Ferengi Rules of Acquisition has finally borne fruit. One principle says that we should focus on ensuring that we can expand our research and development throughout the \[From.GetName\]. With enough research our businesses can maintain their edge.

## Options (1)

1. Rule 74. Knowledge equals Profit.

## Option 1 of 1: Rule 74. Knowledge equals Profit.

Button text key: `STH_relic_hunters.206.a`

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

- [`STH_relic_hunters.200`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_relic_hunters.200`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relic_hunters.200`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.200.md)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.201.md) (`STH_relic_hunters.201`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.202.md) (`STH_relic_hunters.202`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.203.md) (`STH_relic_hunters.203`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.204.md) (`STH_relic_hunters.204`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.205.md) (`STH_relic_hunters.205`)
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.206.md) (`STH_relic_hunters.206`) <- **this event**
- depth 1: [Reading Rules of Acquisition](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.207.md) (`STH_relic_hunters.207`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

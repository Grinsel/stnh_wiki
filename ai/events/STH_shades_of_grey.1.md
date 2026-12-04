# Several Members of the survey team fall ill

- **Type:** Event
- **ID:** `STH_shades_of_grey.1`
- **Listed in:** [Events > STH_shades_of_grey](https://www.stnewhorizons.org/ai/events/groups/sth-shades-of-grey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.1](https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_shades_of_grey` (faction: generic, category: anomaly, 9 events)
- **Title:** Several Members of the survey team fall ill (text key `STH_shades_of_grey.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_shades_of_grey` ([image](https://www.stnewhorizons.org/pictures/shades_of_grey.webp))
- **Source file:** `STH_anomaly_shades_of_grey.txt`

## Description

Many members send to survey \[From.GetName\] have fallen severely ill after being stung by a local plant species. Including \[Root.GetLeaderName\]. Apparently as a result of the puncture a foreign micro-organism has spread to their body and is slowly taking over their nervous systems. Other members of the survey team have since reported having found several dead animals near the plants in question further confirming the seriousness of the situation faced here.

So far no treatment has been able to stop the spread of the organism although some cordrazine based remedies have shown promise in slowing it down. If only we had ample supply of cordrazine available experiments could be conducted on a possibly effective treatment. However as the situation now stands it doesn\`t seem likely that \[Root.GetLeaderName\] and the other members of the survey team will survive.

As a result of this crisis normal operations of the ship have temporarily stopped.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
- **The source:**
  - Add deposit: **Dangerous Wildlife**
- *Log: "STH_shades_of_grey.1 fired.\[Root.GetName\] "*

## Options (3)

1. We cannot afford to spend the cordrazine.
2. We need more time.
3. Spend the Cordrazine.

## Option 1 of 3: We cannot afford to spend the cordrazine.

Button text key: `STH_shades_of_grey.1.a`

### Effects

- Trigger event [STH_shades_of_grey.5](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md) after 40 days

### Triggers events

- [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md)

## Option 2 of 3: We need more time.

Button text key: `STH_shades_of_grey.1.b`

### Effects

- Trigger event [STH_shades_of_grey.8](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) after 30 days

### Triggers events

- [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`)

## Option 3 of 3: Spend the Cordrazine.

Button text key: `STH_shades_of_grey.1.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Cordrazine: Amount: more than 50

### Shows if

The option is only shown if:

- **The owner:**
  - Has Cordrazine: Amount: more than 50

### Effects

- **The owner:**
  - Gain Cordrazine -50
- ***Behind the scenes:***
  - Trigger event [STH_shades_of_grey.2](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md) after 10 days

### Triggers events

- [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md)

## Triggers (3)

Events this event fires:

- [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md) - from option 3
- [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md) - from option 1
- [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`) <- **this event**
- depth 1: [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md)
- depth 1: [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md)
- depth 1: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`)
- depth 2: [Members of the survey team recovering](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md) (`STH_shades_of_grey.3`)
- depth 2: [We ran out of time](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md) (`STH_shades_of_grey.4`)
- depth 2: [Our leader awakens](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.6.md) (`STH_shades_of_grey.6`)
- depth 2: [Most members of the survey team lost](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.7.md) (`STH_shades_of_grey.7`)
- depth 2: [`STH_shades_of_grey.9`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Abandoned Cargo Pod

- **Type:** Event
- **ID:** `anomaly.305`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.305](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.305)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Abandoned Cargo Pod (text key `anomaly.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant` ([image](https://www.stnewhorizons.org/pictures/gas_giant.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A discarded cargo pod was left by someone in the upper atmosphere of \[From.GetName\] long ago. It has somehow escaped the notice of other spacefarers, and its decaying orbit means it would have been lost in the gas giant's crushing atmosphere within another few years. When the crew of the \[Root.GetName\] unsealed the pod, they found a stash of alien jewelry made out of precious metals.

## Description variant 2 of 2

A discarded cargo pod was left by someone in the upper atmosphere of \[From.GetName\] long ago. It has somehow escaped the notice of other spacefarers, and its decaying orbit means it would have been lost in the gas giant's crushing atmosphere within another few cycles. When the drones of the \[Root.GetName\] unsealed the pod, they found a stash of alien jewelry made out of precious metals, these metals could be refined to service us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (4)

1. Melt them down.
2. Sell them.
3. Study their construction.
4. Let's keep them.

## Option 1 of 4: Melt them down.

Button text key: `anomaly.305.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Alloys
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 2 of 4: Sell them.

Button text key: `anomaly.305.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is not a Gestalt Consciousness

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 3 of 4: Study their construction.

Button text key: `anomaly.305.c`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Give Specimen:**
    - Key: Alien Jewelry

## Option 4 of 4: Let's keep them.

Button text key: `anomaly.305.d`

### Shows if

The option is only shown if:

- Requires Ancient Relics DLC

### Effects

- **The owner:**
  - Medium Fixed Artifacts Reward: **yes**
  - **Give Specimen:**
    - Key: Alien Jewelry

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Abandoned Cargo Pod](https://www.stnewhorizons.org/ai/events/anomaly.305.md) (`anomaly.305`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.300`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.300](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

No true \[Root.GetSpeciesName\] could approve of punitive taxation, though from time to time, the state has need to take more in order to create new opportunities for those with the lobes to see them.

Such measures are rarely popular, however.

**Condition** (this text is used if):

- Is at peace

## Description variant 2 of 2

While no true \[Root.GetSpeciesName\] could approve of punitive taxation, the costs of war must be met in order to preserve the \[Root.GetSpeciesName\] way of life.

Minimal taxation today may be all that stands between victory and defeat, and defeat may lead to more taxation tomorrow...

**Condition** (this text is used if):

- Is at war

## Options (4)

1. Propose minor taxation increase.
2. Propose small taxation increase.
3. Propose moderate taxation increase.
4. Back.

## Option 1 of 4: Propose minor taxation increase.

Button text key: `STH_ferengi_mechanics.300.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 2`
        - Is at war
      - Trigger event [STH_ferengi_mechanics.301](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) after 7 days (random delay up to 2 days)
    - **5:**
      - Trigger event [STH_ferengi_mechanics.302](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) after 7 days (random delay up to 2 days)
- Apply modifier **"Minimal Taxes"** for 600 days

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) (`STH_ferengi_mechanics.301`)
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) (`STH_ferengi_mechanics.302`)

## Option 2 of 4: Propose small taxation increase.

Button text key: `STH_ferengi_mechanics.300.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - **Modifier:**
        - `factor = 2`
        - Is at war
      - Trigger event [STH_ferengi_mechanics.301](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) after 7 days (random delay up to 2 days)
    - **10:**
      - Trigger event [STH_ferengi_mechanics.302](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) after 7 days (random delay up to 2 days)
- Apply modifier **"Low Taxes"** for 600 days

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) (`STH_ferengi_mechanics.301`)
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) (`STH_ferengi_mechanics.302`)

## Option 3 of 4: Propose moderate taxation increase.

Button text key: `STH_ferengi_mechanics.300.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 2`
        - Is at war
      - Trigger event [STH_ferengi_mechanics.301](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) after 7 days (random delay up to 2 days)
    - **15:**
      - Trigger event [STH_ferengi_mechanics.302](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) after 7 days (random delay up to 2 days)
- Apply modifier **"Moderate Taxes"** for 600 days

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) (`STH_ferengi_mechanics.301`)
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) (`STH_ferengi_mechanics.302`)

## Option 4 of 4: Back.

Button text key: `STH_ferengi_mechanics.300.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - via option 2 "Review taxation policy."

## Triggers (3)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - from option 4
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) (`STH_ferengi_mechanics.301`) - from option 1, option 2, option 3
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) (`STH_ferengi_mechanics.302`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`) <- **this event**
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.301.md) (`STH_ferengi_mechanics.301`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.302.md) (`STH_ferengi_mechanics.302`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md) (`STH_ferengi_mechanics.600`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.501.md) (`STH_ferengi_mechanics.501`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.502.md) (`STH_ferengi_mechanics.502`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.503.md) (`STH_ferengi_mechanics.503`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.411.md) (`STH_ferengi_mechanics.411`)
- depth 5: [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.101.md) (`STH_ferengi_mechanics.101`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.106.md) (`STH_ferengi_mechanics.106`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.107.md) (`STH_ferengi_mechanics.107`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.102.md) (`STH_ferengi_mechanics.102`)
- depth 4: [Ferengi Loan Offer](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.103.md) (`STH_ferengi_mechanics.103`)
- depth 5: [`STH_ferengi_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.104.md)
- depth 5: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.105.md) (`STH_ferengi_mechanics.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

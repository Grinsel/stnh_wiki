# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.600`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.600](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

Investment opportunities are available to all \[Root.GetSpeciesName\] with the lobes and latinum for business, but the \[Root.GetRulerTitle\] is afforded the most lucrative.

By investing in certain parts of the private sector, productivity can be boosted... but at a cost.

## Options (4)

1. Invest in tube grub futures.
2. Invest in mining futures.
3. Invest in deuterium futures.
4. Back.

## Option 1 of 4: Invest in tube grub futures.

Button text key: `STH_ferengi_mechanics.600.a`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 250

### Effects

- Gain Latinum -250
- Apply modifier **"Tube Grub Futures"** for 480 days

## Option 2 of 4: Invest in mining futures.

Button text key: `STH_ferengi_mechanics.600.b`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 250

### Effects

- Gain Latinum -250
- Apply modifier **"Mining Futures"** for 480 days

## Option 3 of 4: Invest in deuterium futures.

Button text key: `STH_ferengi_mechanics.600.c`

### Requires

The option can only be picked if:

- Has Latinum: Amount: at least 250

### Effects

- Gain Latinum -250
- Apply modifier **"Deuterium Futures"** for 480 days

## Option 4 of 4: Back.

Button text key: `STH_ferengi_mechanics.600.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - via option 1 "Evaluate investment opportunities."

## Triggers (1)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - from option 4

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md) (`STH_ferengi_mechanics.600`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

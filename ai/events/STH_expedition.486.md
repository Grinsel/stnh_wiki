# Flagship 3-Year Mission Year 3: Trader

- **Type:** Event
- **ID:** `STH_expedition.486`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.486](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.486)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Flagship 3-Year Mission Year 3: Trader (text key `STH_expedition.486.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

We have been contacted by a local trader, who has a number of minerals they would be willing to trade with us.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (4)

1. Energy for Omega Molecule.
2. Energy for Pergium.
3. Minerals for Dilithium.
4. Nothing.

## Option 1 of 4: Energy for Omega Molecule.

Button text key: `STH_expedition.486.a`

### Effects

- Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 200 days (random delay up to 50 days)
- **The owner:**
  - Gain Energy Credits -4000, Omega Molecule +100

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Option 2 of 4: Energy for Pergium.

Button text key: `STH_expedition.486.b`

### Effects

- Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 200 days (random delay up to 50 days)
- **The owner:**
  - Gain Energy Credits -4000, Pergium +100

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Option 3 of 4: Minerals for Dilithium.

Button text key: `STH_expedition.486.c`

### Effects

- Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 200 days (random delay up to 50 days)
- **The owner:**
  - Gain Minerals -5000, Dilithium +100

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Option 4 of 4: Nothing.

Button text key: `STH_expedition.486.d`

### Effects

- Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 200 days (random delay up to 50 days)

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`) <- **this event**
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Mission from home](https://www.stnewhorizons.org/ai/events/STH_expedition.487.md) (`STH_expedition.487`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 4: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.1002.md) (`STH_expedition_4.1002`)
- depth 4: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.483.md) (`STH_expedition_4.483`)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 5: [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`)
- depth 5: [Three Year Mission 3: Trader Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.486.md) (`STH_expedition_4.486`)
- depth 5: [Three Year Mission 2: Mission from Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_4.487.md) (`STH_expedition_4.487`)
- depth 6: [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md)
- depth 6: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`)
- depth 6: [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 6: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`)
- depth 7: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.440.md) (`STH_expedition_4.440`)
- depth 7: [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.450.md) (`STH_expedition_4.450`)
- depth 7: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.455.md) (`STH_expedition_4.455`)
- depth 7: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`)
- depth 7: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md) (`STH_expedition_4.471`)
- depth 7: [`STH_expedition_4.476`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.476.md)
- depth 7: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`)
- depth 7: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.477.md) (`STH_expedition_4.477`)
- depth 7: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.479.md) (`STH_expedition_4.479`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.441.md) (`STH_expedition_4.441`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.442.md) (`STH_expedition_4.442`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.443.md) (`STH_expedition_4.443`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.444.md) (`STH_expedition_4.444`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.445.md) (`STH_expedition_4.445`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) (`STH_expedition_4.446`)
- depth 8: [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.451.md) (`STH_expedition_4.451`)
- depth 8: [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) (`STH_expedition_4.452`)
- depth 8: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.456.md) (`STH_expedition_4.456`)
- depth 8: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.457.md) (`STH_expedition_4.457`)
- depth 8: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.466.md) (`STH_expedition_4.466`)
- depth 8: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`)
- depth 8: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.472.md) (`STH_expedition_4.472`)
- depth 8: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`)
- depth 9: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.447.md) (`STH_expedition_4.447`)
- depth 9: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.448.md) (`STH_expedition_4.448`)
- depth 9: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.468.md) (`STH_expedition_4.468`)
- depth 9: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.469.md) (`STH_expedition_4.469`)
- depth 9: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.470.md) (`STH_expedition_4.470`)
- depth 9: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.473.md) (`STH_expedition_4.473`)
- depth 9: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.435.md) (`STH_expedition_4.435`)
- depth 9: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.436.md) (`STH_expedition_4.436`)
- depth 10: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.474.md) (`STH_expedition_4.474`)
- depth 10: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.475.md) (`STH_expedition_4.475`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

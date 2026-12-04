# Beam me to the cloud

- **Type:** Event
- **ID:** `STH_lonely_among_us.6`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.6](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Beam me to the cloud (text key `STH_lonely_among_us.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong4` ([image](https://www.stnewhorizons.org/pictures/lonely_among4.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

With the ship almost inside the energy cloud now \[Root.GetLeaderName\] continues \[Root.Leader.GetHisHer\] odd behaviour and expresses the desire to beam inside the cloud as energy only. This strange wish from \[Root.Leader.GetHerHim\] is met with severe objections from the crew of \[Root.GetName\] as beaming as energy only to the energy cloud would most likely kill \[Root.GetLeaderName\] and because of this and \[Root.Leader.GetHisHer\] earlier out of-character behaviour the crew locks the transporter controls as a precaution.

## Options (2)

1. Stop \[Root.GetLeaderName\] from going with the cloud.
2. Allow \[Root.GetLeaderName\] to transfer to the cloud.

## Option 1 of 2: Stop \[Root.GetLeaderName\] from going with the cloud.

Button text key: `STH_lonely_among_us.6.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: more than 89

### Effects

- **The owner:**
  - Medium Fixed Unity Cost: **yes**
- Trigger event [STH_lonely_among_us.11](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md)

### Triggers events

- [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)

## Option 2 of 2: Allow \[Root.GetLeaderName\] to transfer to the cloud.

Button text key: `STH_lonely_among_us.6.b`

### Effects

- Trigger event [STH_lonely_among_us.8](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md)

### Triggers events

- [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)

## Triggered By (1)

Events that fire this event:

- [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`) - via option 1 "This seems very out of character for \[Root.GetLeaderName\]."

## Triggers (2)

Events this event fires:

- [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`) - from option 2
- [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`)
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`) <- **this event**
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

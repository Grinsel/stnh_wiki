# Beam me to the cloud

- **Type:** Event
- **ID:** `STH_lonely_among_us.7`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.7](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Beam me to the cloud (text key `STH_lonely_among_us.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong4` ([image](https://www.stnewhorizons.org/pictures/lonely_among4.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

With the ship almost inside the energy cloud now \[Root.GetLeaderName\] all of a sudden tells the crew to prepare for a site to site transport from \[Root.GetName\] to inside the nebula and also that \[Root.Leader.GetSheHe\] will be personally handling the transport from one of the transporter rooms. Confused by these orders the bridge crew inquires if some sort of probing device should also be prepared for the transport, but \[Root.GetLeaderName\] just tells them to follow the orders and leaves the bridge.

Monitoring the transport process from the bridge it soon becomes obvious to the crew that \[Root.GetLeaderName\] is configuring the transporter for a very specific matter to energy personnel transport to the energy cloud with no one but \[Root.Leader.GetHerHim\] being in the transporter room. Seeing this the bridge crew contacts \[Root.GetLeaderName\] to enquier about what is happening, but the only respond they get is that \[Root.GetLeaderName\] is joining the cloud to explore the galaxy as energy followed by the communication being cut and both the transporter controls and room door being locked.

With it now becoming obvious that \[Root.GetLeaderName\] is indeed trying to transport to the energy cloud the question becomes should the crew do whatever it takes to abort the transport or allow \[Root.Leader.GetHerHim\] to join the energy cloud despite the potential significant risks of the operation?

## Options (2)

1. Quickly cut the power to the transporters.
2. Allow \[Root.GetLeaderName\] to transfer to the cloud.

## Option 1 of 2: Quickly cut the power to the transporters.

Button text key: `STH_lonely_among_us.7.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: more than 449

### Effects

- **The owner:**
  - Large Fixed Unity Cost: **yes**
- Trigger event [STH_lonely_among_us.11](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md)

### Triggers events

- [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)

## Option 2 of 2: Allow \[Root.GetLeaderName\] to transfer to the cloud.

Button text key: `STH_lonely_among_us.7.b`

### Effects

- Trigger event [STH_lonely_among_us.8](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md)

### Triggers events

- [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)

## Triggered By (1)

Events that fire this event:

- [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`) - via option 1 "We should already have plenty of data on this phenomenon."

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
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`) <- **this event**
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

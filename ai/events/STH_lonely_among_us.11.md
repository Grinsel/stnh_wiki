# Transport blocked

- **Type:** Event
- **ID:** `STH_lonely_among_us.11`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.11](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Transport blocked (text key `STH_lonely_among_us.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

After the crew of \[Root.GetName\] has blocked the transport of \[Root.GetLeaderName\] as energy to the energy cloud \[Root.Leader.GetHeSheCap\] reveals to them, that during the scanning process of the energy nebula and the energy discharges observed on the ship an energy being was accidentally picked up aboard and is now sharing \[Root.Leader.GetHisHer\] body. To safely break up this connection \[Root.GetLeaderName\] suggests setting up a portable scanner for the energy being to leave \[Root.Leader.GetHisHer\] body and to transport back to the cloud.

It seems that this option is acceptable for both the crew of \[Root.GetName\] and to the energy being, although the energy creature insists on monitoring the transporter setup and only leaving \[Root.GetLeaderName\]'s body for the device once transport is in progress. Finally with the transport complete \[Root.GetLeaderName\] is back to normal and the energy cloud once received the transport accelarates to warp speed and exits the system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Lonely Among Us Nebula
  - Destroy Ambient Object: THIS

## Options (1)

1. Good to have \[Root.GetLeaderName\] back.

## Option 1 of 1: Good to have \[Root.GetLeaderName\] back.

Button text key: `STH_lonely_among_us.11.a`

### Effects

- Remove global flag *"lonely_among_us"*

## Triggered By (2)

Events that fire this event:

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`) - via option 1 "Stop \[Root.GetLeaderName\] from going with the cloud."
- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`) - via option 1 "Quickly cut the power to the transporters."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`)
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`) <- **this event**
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

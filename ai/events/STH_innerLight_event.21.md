# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.21`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.21](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] locks weapons on the probe and fires.

With a silent explosion the beam emitter on the probe disappears in a cloud of debris, cutting off the nucleonic beam.

The \[Root.Owner.GetCaptainTitle\] remains in \[Root.Leader.GetHerHis\] sleeping state for a minute, before suddenly screaming and spasming violently on the floor.

The medical team try to sedate \[Root.Leader.GetHerHim\], but nothing seems to work.

After minutes of torment, \[Root.GetLeaderName\] lets out a sigh and dies.

While the death of the \[Root.Owner.GetCaptainTitle\] is a disaster, the disabled probe offers some compensation. On analysis of its data core, it is revealed to contain teraquads of historical information relating to a now-extinct civilisation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"innerLightFiredProbe"*
- Remove ship flag *"innerLightRaisedShields"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_innerLight_event.21.a`

### Effects

- **The leader:**
  - **Kill leader:**
    - Show Notification: **no**
- **The owner:**
  - Large Plus Fixed Society Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - via option 1 "Full power to weapons.", option 2 "Fire to disable."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) (`STH_innerLight_event.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

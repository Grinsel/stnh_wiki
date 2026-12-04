# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.7`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

Several minutes pass as \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] seems to sleep soundly.

The crew is uneasy about allowing an alien influence to paralyse \[Root.Owner.GetCaptainTitle\], with the Tactical Officer suggesting again that weapons be fired to disable the probe.

Countering this, the Medical Officer insists that the \[Root.Owner.GetCaptainTitle\] appears otherwise unharmed, and that it may be prudent to keep the beam in place until it comes to a conclusion.

## Options (3)

1. Continue to monitor the \[Root.Owner.GetCaptainTitle\].
2. Fire \[Root.Owner.GetMainEnergyWeapon\]s.
3. Raise shields.

## Option 1 of 3: Continue to monitor the \[Root.Owner.GetCaptainTitle\].

Button text key: `STH_innerLight_event.7.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.8](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.8.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.8.md) (`STH_innerLight_event.8`)

## Option 2 of 3: Fire \[Root.Owner.GetMainEnergyWeapon\]s.

Button text key: `STH_innerLight_event.7.b`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"innerLightFiredProbe"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.3](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)

## Option 3 of 3: Raise shields.

Button text key: `STH_innerLight_event.7.c`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"innerLightRaisedShields"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.5](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`)

## Triggered By (3)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - via option 2 "Hold position."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - via option 1 "Lower shields."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`) - via option 2 "Hold steady."

## Triggers (3)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - from option 3
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.8.md) (`STH_innerLight_event.8`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.3`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] locks weapons on the probe as the Executive Officer mulls the risk to the \[Root.Owner.GetCaptainTitle\] of destroying the probe against disabling it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"innerLightFiredProbe"*

## Options (2)

1. Full power to weapons.
2. Fire to disable.

## Option 1 of 2: Full power to weapons.

Button text key: `STH_innerLight_event.3.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_innerLight_event.21](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.22](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) after 3 days
    - **20:**
      - Trigger event [STH_innerLight_event.23](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) after 3 days
    - **20:**
      - Trigger event [STH_innerLight_event.24](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) after 3 days
    - **20:**
      - Trigger event [STH_innerLight_event.25](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) after 3 days
    - **40:**
      - Trigger event [STH_innerLight_event.26](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.27](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) (`STH_innerLight_event.21`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) (`STH_innerLight_event.22`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) (`STH_innerLight_event.23`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) (`STH_innerLight_event.24`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) (`STH_innerLight_event.25`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) (`STH_innerLight_event.26`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`)

## Option 2 of 2: Fire to disable.

Button text key: `STH_innerLight_event.3.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_innerLight_event.21](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) after 3 days
    - **20:**
      - Trigger event [STH_innerLight_event.22](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) after 3 days
    - **40:**
      - Trigger event [STH_innerLight_event.23](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.24](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) after 3 days
    - **20:**
      - Trigger event [STH_innerLight_event.25](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.26](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.27](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) (`STH_innerLight_event.21`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) (`STH_innerLight_event.22`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) (`STH_innerLight_event.23`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) (`STH_innerLight_event.24`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) (`STH_innerLight_event.25`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) (`STH_innerLight_event.26`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`)

## Triggered By (4)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) - via option 2 "Fire \[Root.Owner.GetMainEnergyWeapon\]s."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - via option 3 "Fire \[Root.Owner.GetMainEnergyWeapon\]s."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - via option 2 "Fire \[Root.Owner.GetMainEnergyWeapon\]s."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - via option 2 "Fire \[Root.Owner.GetMainEnergyWeapon\]s."

## Triggers (7)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) (`STH_innerLight_event.21`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) (`STH_innerLight_event.22`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) (`STH_innerLight_event.23`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) (`STH_innerLight_event.24`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) (`STH_innerLight_event.25`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) (`STH_innerLight_event.26`) - from option 1, option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`) - from option 1, option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) <- **this event**

## Flags set by this event

`innerLightFiredProbe`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

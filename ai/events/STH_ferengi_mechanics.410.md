# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.410`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.410](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.410)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.410.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

The Ferengi Marauders \[Root.GetRulerTitle\] \[Root.GetRulerName\] requested have accepted the proposed contract, and are en route to \[ferengiPrivateerTargetPlanet.GetName\] to strike at the \[ferengiPrivateerTarget.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengiPrivateerTarget"* is set
  - Remember this as target *"ferengiPrivateerTarget"*
- **Target "ferengiPrivateerTarget":**
  - **If the following is true:**
    - **For any owned planet where:**
      - **The planet:**
        - Has Mining Station: **yes**
      - **The star system:**
        - **Not:** Is the same as Target "ferengiPrivateerTarget.capital scope.solar system"
  - **Then do:**
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Mining Station: **yes**
        - **The star system:**
          - **Not:** Is the same as Target "ferengiPrivateerTarget.capital scope.solar system"
      - Remember this as target *"ferengiPrivateerTargetPlanet"*
  - **Otherwise, if:**
    - **For any owned planet where:**
      - **The planet:**
        - Has Research Station: **yes**
      - **The star system:**
        - **Not:** Is the same as Target "ferengiPrivateerTarget.capital scope.solar system"
  - **Then do:**
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Research Station: **yes**
        - **The star system:**
          - **Not:** Is the same as Target "ferengiPrivateerTarget.capital scope.solar system"
      - Remember this as target *"ferengiPrivateerTargetPlanet"*
  - **Otherwise:**
    - **Pick a random owned planet:**
      - Remember this as target *"ferengiPrivateerTargetPlanet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_ferengi_mechanics.410.a`

### Effects

- ***Behind the scenes:***
  - **Target "ferengiPrivateerTarget":**
    - Spawn Small Ferengi Privateers: **yes**
    - Remove country flag *"ferengiPrivateerTarget"*
    - **The newly created fleet:**
      - **Set Location:**
        - **Target:** event_target:ferengiPrivateerTargetPlanet
        - +400 Distance
        - Angle:
      - **Queue Actions:**
        - Move To: Event Target:FerengiPrivateerTargetPlanet
        - **Effect:**
          - Id: STH Ferengi Mechanics.410.Effect.1
          - Trigger event [STH_ferengi_mechanics.420](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) after 360 days (random delay up to 7 days)

### Triggers events

- [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`) - via option 1 "Ferengi Marauders."

## Triggers (1)

Events this event fires:

- [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

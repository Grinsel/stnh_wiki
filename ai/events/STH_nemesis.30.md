# The Reman Problem

- **Type:** Event
- **ID:** `STH_nemesis.30`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.30](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** The Reman Problem (text key `STH_nemesis.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

As organised by Senator Tal'Aura and a number of high ranking military and political figures, the case for further integration of the Reman population into the Romulan empire was put forward. With assistance from the Reman forces the group believe the Star Empire could be in a position to challenge any empire in the Alpha or beta quadrant within the next few months, but only if a full alliance was struck with the Reman's and granting their representative, a mysterious figure only referred to as Shinzon, a high ranking position in the Senate.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (3)

1. Send them back to that black rock they came from.
2. Allow the Reman's their freedom in society.
3. Set the Remans free to fend for themselves.

## Option 1 of 3: Send them back to that black rock they came from.

Button text key: `STH_nemesis.30.a`

### Effects

- Trigger event [STH_nemesis.31](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- Base priority: 2
- **More likely (x10000)** if Canon Mode Activated:

### Triggers events

- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md) (`STH_nemesis.31`)

## Option 2 of 3: Allow the Reman's their freedom in society.

Button text key: `STH_nemesis.30.b`

### Effects

- Set country flag *"reman_uprising_free"*
- Large Fixed Dilithium Cost: **yes**
- ***Behind the scenes:***
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - **Set Citizenship Type:**
      - Type: Residence
      - Cooldown: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Dilithium
  - `value = -0.05`
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Apply modifier **"Reman Freedom"** for 3600 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - Apply modifier **"Romulan anger at Reman freedom"** for 3600 days
- ***Behind the scenes:***
  - Trigger event [STH_nemesis.4](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) after 360 days (random delay up to 60 days)
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [STH_nemesis.3](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) after 2 days

### Triggers events

- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`)

### Flags set

`reman_uprising_free`

## Option 3 of 3: Set the Remans free to fend for themselves.

Button text key: `STH_nemesis.30.c`

### Effects

- Trigger event [STH_nemesis.53](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) after 2 days

### Triggers events

- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)

## Triggered By (1)

Events that fire this event:

- [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`) - via option 3 "Prepare the Senate for the \[Root.GetRulerTitle\]'s arrival."

## Triggers (4)

Events this event fires:

- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`) - from option 2
- [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`) - from option 2
- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md) (`STH_nemesis.31`) - from option 1
- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`) <- **this event**

## Flags set by this event

`reman_uprising_free`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

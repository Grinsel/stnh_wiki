# Reman Discontent

- **Type:** Event
- **ID:** `STH_nemesis.1`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.1](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman Discontent (text key `STH_nemesis.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman1` ([image](https://www.stnewhorizons.org/pictures/reman1.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

\[Root.GetRulerTitle\], after years of sulking in their dark pits on that pitiful rock of a planet Remus, we have been approached by a group of Remans represented by an individual who only refers to himself as the 'Viceroy'. They are requesting equal rights within the \[Root.GetName\] and the same status as the ordinary Romulan citizen. Granting them these rights would appease the Reman population, but would cause uproar across the Romulan Empire and massive discontent within our Romulan population, who would never approve of being considered equal to these Reman veruul!

Our military leaders have also reminded us that this would also hit our Dilithium production and rid us of valuable foot soldiers.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **None of these:**
  - Country flag *"reman_uprising_free"* is set
  - Country flag *"reman_uprising_rejected"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 80
    - Years passed: fewer than 99
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 15
- Country flag *"romulan_star_empire"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Planet Remus
- **Any Owned Pop Group:**
  - Species class is **Humanoid**
  - **Has Citizenship Type:**
    - Type: Slaves

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"reman_uprising_1"*

## Options (2)

1. Denied! Return them to the dark!
2. Grant them their freedom.

## Option 1 of 2: Denied! Return them to the dark!

Button text key: `STH_nemesis.1.a`

### Effects

- Large Plus Fixed Dilithium Reward: **yes**
- Set country flag *"reman_uprising_rejected"* (10 years)
- **Gain monthly resources (scaled):**
  - Resource: Dilithium
  - `value = 0.01`
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Apply modifier **"Reman discontent"** for 3600 days
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [STH_nemesis.2](https://www.stnewhorizons.org/ai/events/STH_nemesis.2.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`
- **More likely (x1000)** if Canon Mode Activated:

### Triggers events

- [Reman equal status rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.2.md) (`STH_nemesis.2`)

### Flags set

`reman_uprising_rejected`

## Option 2 of 2: Grant them their freedom.

Button text key: `STH_nemesis.1.b`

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

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Canon Mode Activated:

### Triggers events

- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`)

### Flags set

`reman_uprising_free`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (3)

Events this event fires:

- [Reman equal status rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.2.md) (`STH_nemesis.2`) - from option 1
- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`) - from option 2
- [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- depth 7: [Reman Discontent](https://www.stnewhorizons.org/ai/events/STH_nemesis.1.md) (`STH_nemesis.1`) <- **this event**

## Flags set by this event

`reman_uprising_1`, `reman_uprising_free`, `reman_uprising_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

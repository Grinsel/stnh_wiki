# A demand from the Reman Free State

- **Type:** Event
- **ID:** `STH_nemesis.7`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.7](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** A demand from the Reman Free State (text key `STH_nemesis.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

\[Root.GetRulerTitle\]

I am Viceroy \[reman_rebel_leader.GetName\] representing the Reman's of Remus, for too long we have been condemned to the dark and forced to dig the Dilithium that powers the empire, whilst we are treated little better than the machines that toil those deep mines. No longer will we be subject to your oppression, we demand the same rights as any Romulan or you will know our fury.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 150
    - Years passed: at most 200
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 73
    - Years passed: at most 83
- **Any Owned Pop Group:**
  - Species class is **Humanoid**
  - **Has Citizenship Type:**
    - Type: Slaves

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new country:**
  - Name: 'Reman Free States
  - Ship Prefix: RW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RemanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 7.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - black
      - green
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"reman_uprising_country_1"*
  - Remember this globally as target *"reman_uprising_country_1"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RemanSpecies
    - Name: Sicrix
    - +4 Skill
- **The newly created leader:**
  - Set leader flag *"reman_rebel_leader"*
  - Remember this as target *"reman_rebel_leader"*

## Options (3)

1. Demand?! Suffer the wrath of a Romulan disruptor.
2. Return to work Reman or your people will suffer.
3. We agree to your demands.

## Option 1 of 3: Demand?! Suffer the wrath of a Romulan disruptor.

Button text key: `STH_nemesis.7.a`

### Effects

- **Response text:** Then we shall meet you on the battlefield Romulan and you shall understand the fury of the Remans.
- Set country flag *"reman_uprising_threat"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_nemesis.9](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) after 5 days (random delay up to 2 days)
  - **30:**
    - Trigger event [STH_nemesis.8](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) after 5 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Reman's back down](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) (`STH_nemesis.8`)
- [Under attack from Reman Forces](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) (`STH_nemesis.9`)

### Flags set

`reman_uprising_threat`

## Option 2 of 3: Return to work Reman or your people will suffer.

Button text key: `STH_nemesis.7.b`

### Effects

- **Response text:** Only a true monster would threaten the innocent, we shall consider your words and remember your actions here today.
- Set country flag *"reman_uprising_warn"*
- **Randomly choose one of:**
  - **20:**
    - Trigger event [STH_nemesis.9](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) after 5 days (random delay up to 2 days)
  - **80:**
    - Trigger event [STH_nemesis.8](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) after 5 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Reman's back down](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) (`STH_nemesis.8`)
- [Under attack from Reman Forces](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) (`STH_nemesis.9`)

### Flags set

`reman_uprising_warn`

## Option 3 of 3: We agree to your demands.

Button text key: `STH_nemesis.7.c`

### Effects

- **Response text:** This is a day to rejoice.
- Set country flag *"reman_uprising_free"*
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Humanoid**
  - **Set Citizenship Type:**
    - Type: Residence
    - Cooldown: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Dilithium
  - `value = -0.05`
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.3](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) after 2 days

### Triggers events

- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)

### Flags set

`reman_uprising_free`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (3)

Events this event fires:

- [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`) - from option 3
- [Reman's back down](https://www.stnewhorizons.org/ai/events/STH_nemesis.8.md) (`STH_nemesis.8`) - from option 1, option 2
- [Under attack from Reman Forces](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) (`STH_nemesis.9`) - from option 1, option 2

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
- depth 7: [A demand from the Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.7.md) (`STH_nemesis.7`) <- **this event**

## Flags set by this event

`reman_rebel_leader`, `reman_uprising_country_1`, `reman_uprising_free`, `reman_uprising_threat`, `reman_uprising_warn`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

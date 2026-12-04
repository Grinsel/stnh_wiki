# Shinzon defeated

- **Type:** Event
- **ID:** `STH_nemesis.51`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.51](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Shinzon defeated (text key `STH_nemesis.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nemesisBattle` ([image](https://www.stnewhorizons.org/pictures/nemesisBattle.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With the crews from the \[Root.GetName\] and the Valdore both surviving the battle the ships are now free to return to their respective homeworlds knowing that they are now safe from any further attack from Shinzon. It was easy for the Commanding Officer to understand that circumstances could shape the lives of individuals very differently and the plight of the Reman people very much remained a matter of concern.

## Description variant 2 of 2

In a complete victory for Shinzon and his Reman conspirators left the ships from the Romulan Star Empire and \[Root.GetName\] defeated, unable to match the power of the mighty Thalaron weapons. The \[Root.GetName\] must now wait and see what the fallout from the battle will be.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Leading a diplomatic mission**
  - Remember this as target *"nemesis_leader"*
  - Lose trait: **Leading a diplomatic mission**
  - +500 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"donatra_leader"* is set
    - Set global flag *"donatra_survived"*

## Options (4)

1. Congratulations.
2. Good News.
3. OK.
4. A tragic event.

## Option 1 of 4: Congratulations.

Button text key: `STH_nemesis.51.a`

### Shows if

The option is only shown if:

- Country flag *"nemesis_leader_survived"* is set
- Global flag *"donatra_survived"* is set

### Effects

- Gain Influence +500, Energy Credits +5000, Unity +200
- Trigger event [STH_nemesis.52](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) after 10 days (random delay up to 5 days)
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Leading a diplomatic mission**
  - Lose trait: **Leading a diplomatic mission**

### Triggers events

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)

## Option 2 of 4: Good News.

Button text key: `STH_nemesis.51.b`

### Shows if

The option is only shown if:

- Country flag *"nemesis_leader_survived"* is set
- **Not:** Global flag *"donatra_survived"* is set

### Effects

- Gain Influence +250, Energy Credits +2500, Unity +100
- Trigger event [STH_nemesis.52](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) after 10 days (random delay up to 5 days)
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Leading a diplomatic mission**
  - Lose trait: **Leading a diplomatic mission**

### Triggers events

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)

## Option 3 of 4: OK.

Button text key: `STH_nemesis.51.c`

### Shows if

The option is only shown if:

- Global flag *"donatra_survived"* is set
- **Not:** Country flag *"nemesis_leader_survived"* is set

### Effects

- Gain Influence +150, Energy Credits +1500, Unity +50
- Trigger event [STH_nemesis.52](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) after 10 days (random delay up to 5 days)

### Triggers events

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)

## Option 4 of 4: A tragic event.

Button text key: `STH_nemesis.51.d`

### Shows if

The option is only shown if:

- **None of these:**
  - Global flag *"donatra_survived"* is set
  - Country flag *"nemesis_leader_survived"* is set

### Effects

- Gain Influence +50, Unity +10
- Trigger event [STH_nemesis.52](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) after 10 days (random delay up to 5 days)

### Triggers events

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)

## Triggered By (2)

Events that fire this event:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`) - via option 1 "Good News."
- [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)
- depth 8: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`) <- **this event**

## Flags set by this event

`donatra_survived`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

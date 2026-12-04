# Reman population attacked

- **Type:** Event
- **ID:** `STH_nemesis.4`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.4](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman population attacked (text key `STH_nemesis.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

In the early hours of the morning a small branch of the Romulan military, potentially supported by the Tal Shiar and an organised civilian group destroyed a Reman habitat on Remus in protest against the decision to grant the Reman's equal rights within the Empire. The group calling themselves 'The true Romulan way' have demanded that the Remans are once again forced into slavery and any notion of granting them freedom is removed.

Our loyal military commanders believe they have enough evidence to destroy this faction or we can bow to their demands.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"reman_uprising_free"* is set

## Options (2)

1. Return the Remans to their proper place.
2. We do not submit to terrorists.

## Option 1 of 2: Return the Remans to their proper place.

Button text key: `STH_nemesis.4.a`

### Effects

- Remove country flag *"reman_uprising_free"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - Remove modifier **"Romulan anger at Reman freedom"**
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Humanoid**
  - **Set Citizenship Type:**
    - Type: Slaves
    - Cooldown: **yes**
    - Empire: Root
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Remove modifier **"Reman Freedom"**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.5](https://www.stnewhorizons.org/ai/events/STH_nemesis.5.md) after 2 days

### Triggers events

- [Dissatisfaction amongst the population of Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.5.md) (`STH_nemesis.5`)

## Option 2 of 2: We do not submit to terrorists.

Button text key: `STH_nemesis.4.b`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Has trait **Tal Shiar Operative**
      - Has trait **Zhat Vash Operative**
    - Has Total Skill: at most 3
  - **Kill leader:**
    - Show Notification: **yes**
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.6](https://www.stnewhorizons.org/ai/events/STH_nemesis.6.md) after 2 days

### Triggers events

- [Reman returned to slavery](https://www.stnewhorizons.org/ai/events/STH_nemesis.6.md) (`STH_nemesis.6`)

## Triggered By (2)

Events that fire this event:

- [Reman Discontent](https://www.stnewhorizons.org/ai/events/STH_nemesis.1.md) (`STH_nemesis.1`) - via option 2 "Grant them their freedom."
- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`) - via option 2 "Allow the Reman's their freedom in society."

## Triggers (2)

Events this event fires:

- [Dissatisfaction amongst the population of Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.5.md) (`STH_nemesis.5`) - from option 1
- [Reman returned to slavery](https://www.stnewhorizons.org/ai/events/STH_nemesis.6.md) (`STH_nemesis.6`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman population attacked](https://www.stnewhorizons.org/ai/events/STH_nemesis.4.md) (`STH_nemesis.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

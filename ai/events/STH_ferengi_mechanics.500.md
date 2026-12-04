# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.500`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.500](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

The 'Rules of Acquisition Review Conference' marks the traditional end of most Ferengi Commerce Authority sessions.

By bringing together the sharpest and most cunning businessmen from across the \[Root.GetName\], the opportunities for networking can prove very lucrative.

## Options (4)

1. Organise a modest conference.
2. Organise a standard conference.
3. Organise an extravagant conference.
4. Back.

## Option 1 of 4: Organise a modest conference.

Button text key: `STH_ferengi_mechanics.500.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.501](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.501.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.501.md) (`STH_ferengi_mechanics.501`)

## Option 2 of 4: Organise a standard conference.

Button text key: `STH_ferengi_mechanics.500.b`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: at least 200

### Effects

- Medium Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.502](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.502.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 300

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.502.md) (`STH_ferengi_mechanics.502`)

## Option 3 of 4: Organise an extravagant conference.

Button text key: `STH_ferengi_mechanics.500.c`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: at least 800

### Effects

- Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.503](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.503.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 1000

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.503.md) (`STH_ferengi_mechanics.503`)

## Option 4 of 4: Back.

Button text key: `STH_ferengi_mechanics.500.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - via option 4 "Convene 'Rules of Acquisition' Networking Conference."

## Triggers (4)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - from option 4
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.501.md) (`STH_ferengi_mechanics.501`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.502.md) (`STH_ferengi_mechanics.502`) - from option 2
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.503.md) (`STH_ferengi_mechanics.503`) - from option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

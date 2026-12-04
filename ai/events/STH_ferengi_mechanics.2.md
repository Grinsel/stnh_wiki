# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.2`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

The bi-annual Ferengi Commerce Authority board meeting has been convened, with \[Root.GetRulerTitle\] \[Root.GetRulerName\] chairing.

Businessmen across the \[Root.GetName\] await the minutes of the session eagerly, to learn of new opportunities for profit.

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- **Not:** Has policy: *"twoyearly_OFF"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ferengi_commerce_authority_effect"* (600 days)

## Options (5)

1. Evaluate investment opportunities.
2. Review taxation policy.
3. Charter privateers.
4. Convene 'Rules of Acquisition' Networking Conference.
5. End session.

## Option 1 of 5: Evaluate investment opportunities.

Button text key: `STH_ferengi_mechanics.2.aa`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.600](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md) (`STH_ferengi_mechanics.600`)

## Option 2 of 5: Review taxation policy.

Button text key: `STH_ferengi_mechanics.2.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.300](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)

## Option 3 of 5: Charter privateers.

Button text key: `STH_ferengi_mechanics.2.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.400](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)

## Option 4 of 5: Convene 'Rules of Acquisition' Networking Conference.

Button text key: `STH_ferengi_mechanics.2.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.500](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`)

## Option 5 of 5: End session.

Button text key: `STH_ferengi_mechanics.2.f`

## Triggered By (5)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.100.md) (`STH_ferengi_mechanics.100`) - via option 6 "Back."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`) - via option 4 "Back."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - via option 6 "Back."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`) - via option 4 "Back."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md) (`STH_ferengi_mechanics.600`) - via option 4 "Back."

## Triggers (4)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`) - from option 2
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - from option 3
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.500.md) (`STH_ferengi_mechanics.500`) - from option 4
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.600.md) (`STH_ferengi_mechanics.600`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) <- **this event**

## Flags set by this event

`ferengi_commerce_authority_effect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.401`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.401](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

A number of groups exist that can perform targeted strikes at our enemy's infrastructure. At a price...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengiPrivateerTarget"* is set
  - Remember this as target *"ferengiPrivateerTarget"*

## Options (3)

1. Ferengi Marauders.
2. Nausicaan Raiders.
3. Back.

## Option 1 of 3: Ferengi Marauders.

Button text key: `STH_ferengi_mechanics.401.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 300
- Has Minerals: Amount: at least 300

### Effects

- Gain Energy Credits -300, Minerals -300
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.410](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`)

## Option 2 of 3: Nausicaan Raiders.

Button text key: `STH_ferengi_mechanics.401.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 600
- Has Minerals: Amount: at least 300
- **For any country where:**
  - Species class is **Humanoid**
  - Has communications with Root

### Shows if

The option is only shown if:

- **For any country where:**
  - Species class is **Humanoid**
  - Has communications with Root

### Effects

- Gain Energy Credits -600, Minerals -300
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.411](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.411.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 600
  - Has Minerals: Amount: at least 300
  - **For any country where:**
    - Species class is **Humanoid**
    - Has communications with Root

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.411.md) (`STH_ferengi_mechanics.411`)

## Option 3 of 3: Back.

Button text key: `STH_ferengi_mechanics.401.zz`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.400](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)

## Triggered By (1)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - via option 2 "\[ferengiPrivateerTargetCandidate1.GetName\]", option 3 "\[ferengiPrivateerTargetCandidate2.GetName\]", option 4 "\[ferengiPrivateerTargetCandidate3.GetName\]", option 5 "\[ferengiPrivateerTargetCandidate4.GetName\]"

## Triggers (3)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - from option 3
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.411.md) (`STH_ferengi_mechanics.411`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

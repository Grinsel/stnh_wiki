# Ferengi Commerce Authority

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.400`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.400](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** Ferengi Commerce Authority (text key `STH_ferengi_mechanics.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

Commerce is the domain of the \[Root.GetSpeciesName\], not war. But if the \[Root.GetName\] has to engage in conflict with others, then is it not preferable that it be done as commercially - and deniable - as possible?

By chartering private paramilitary organisations to attack the \[Root.GetName\]'s enemies, \[Root.GetRulerTitle\] \[Root.GetRulerName\] is able to avoid wasting valuable ships, while adding a layer of deniability to the offensive actions. All that is needed is a target.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"ferengiPrivateerTarget"* is set
  - Remove country flag *"ferengiPrivateerTarget"*
- **Pick a random country:**
  - **Where:**
    - Valid Privateer Target: **yes**
  - Remember this as target *"ferengiPrivateerTargetCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Privateer Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiPrivateerTargetCandidate1
      - Is Country: Root
  - Remember this as target *"ferengiPrivateerTargetCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Privateer Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiPrivateerTargetCandidate1
      - Is Country: Event Target:FerengiPrivateerTargetCandidate2
      - Is Country: Root
  - Remember this as target *"ferengiPrivateerTargetCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Privateer Target: **yes**
    - **None of these:**
      - Is Country: Event Target:FerengiPrivateerTargetCandidate1
      - Is Country: Event Target:FerengiPrivateerTargetCandidate2
      - Is Country: Event Target:FerengiPrivateerTargetCandidate3
      - Is Country: Root
  - Remember this as target *"ferengiPrivateerTargetCandidate4"*

## Options (6)

1. Request a revised list of targets.
2. \[ferengiPrivateerTargetCandidate1.GetName\]
3. \[ferengiPrivateerTargetCandidate2.GetName\]
4. \[ferengiPrivateerTargetCandidate3.GetName\]
5. \[ferengiPrivateerTargetCandidate4.GetName\]
6. Back.

## Option 1 of 6: Request a revised list of targets.

Button text key: `STH_ferengi_mechanics.400.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.400](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)

## Option 2 of 6: \[ferengiPrivateerTargetCandidate1.GetName\]

Button text key: `STH_ferengi_mechanics.400.b`

### Shows if

The option is only shown if:

- Target "ferengiPrivateerTargetCandidate1" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiPrivateerTargetCandidate1" exists
  - **Then do:**
    - **Target "ferengiPrivateerTargetCandidate1":**
      - Set country flag *"ferengiPrivateerTarget"*
    - Trigger event [STH_ferengi_mechanics.401](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiPrivateerTargetCandidate1" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)

### Flags set

`ferengiPrivateerTarget`

## Option 3 of 6: \[ferengiPrivateerTargetCandidate2.GetName\]

Button text key: `STH_ferengi_mechanics.400.c`

### Shows if

The option is only shown if:

- Target "ferengiPrivateerTargetCandidate2" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiPrivateerTargetCandidate2" exists
  - **Then do:**
    - **Target "ferengiPrivateerTargetCandidate2":**
      - Set country flag *"ferengiPrivateerTarget"*
    - Trigger event [STH_ferengi_mechanics.401](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiPrivateerTargetCandidate2" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)

### Flags set

`ferengiPrivateerTarget`

## Option 4 of 6: \[ferengiPrivateerTargetCandidate3.GetName\]

Button text key: `STH_ferengi_mechanics.400.d`

### Shows if

The option is only shown if:

- Target "ferengiPrivateerTargetCandidate3" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiPrivateerTargetCandidate3" exists
  - **Then do:**
    - **Target "ferengiPrivateerTargetCandidate3":**
      - Set country flag *"ferengiPrivateerTarget"*
    - Trigger event [STH_ferengi_mechanics.401](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiPrivateerTargetCandidate3" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)

### Flags set

`ferengiPrivateerTarget`

## Option 5 of 6: \[ferengiPrivateerTargetCandidate4.GetName\]

Button text key: `STH_ferengi_mechanics.400.e`

### Shows if

The option is only shown if:

- Target "ferengiPrivateerTargetCandidate4" exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "ferengiPrivateerTargetCandidate4" exists
  - **Then do:**
    - **Target "ferengiPrivateerTargetCandidate4":**
      - Set country flag *"ferengiPrivateerTarget"*
    - Trigger event [STH_ferengi_mechanics.401](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if Target "ferengiPrivateerTargetCandidate4" exists

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)

### Flags set

`ferengiPrivateerTarget`

## Option 6 of 6: Back.

Button text key: `STH_ferengi_mechanics.400.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md)

### Triggers events

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)

## Triggered By (3)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - via option 3 "Charter privateers."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - via option 1 "Request a revised list of targets."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`) - via option 3 "Back."

## Triggers (3)

Events this event fires:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`) - from option 6
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) - from option 1
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`) - from option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`) <- **this event**

## Flags set by this event

`ferengiPrivateerTarget`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

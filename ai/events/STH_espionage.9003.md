# Federation Council Hearing

- **Type:** Event
- **ID:** `STH_espionage.9003`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9003](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Federation Council Hearing (text key `STH_espionage.9003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetIntel` ([image](https://www.stnewhorizons.org/pictures/starfleetIntel.webp))
- **Source file:** `STH_espionage.txt`

## Description

The evidence against the \[From.GetName\] has been circulated to every member delegation. The Council cannot ignore a breach of confidence between member worlds, but a public censure could deepen the fracture. We can demand accountability or circulate a classified threat assessment and concentrate on protecting the Federation's shared subspace infrastructure.

## Trigger Conditions

The event can only fire if:

- The source exists
- Has Federation: **yes**
- **The source:**
  - Has Federation: **yes**
  - **The federation:**
    - Is the same as The root scope -> The federation

## Options (2)

1. File a formal censure.
2. Share a classified threat assessment.

## Option 1 of 2: File a formal censure.

Button text key: `STH_espionage.9003.a`

**Tooltip:** *Further reduces Federation Cohesion by 25, and imposes an additional opinion and trust penalty between us and the \[From.GetName\].* (key `STH_espionage.9003.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply opinion modifier *"sth_opinion_federation_censure"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = -25`
  - **The source:**
    - **Add Trust:**
      - Who: Root
      - `amount = -25`
  - **The federation:**
    - -25 Add Cohesion

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **The source:**
    - Is Rival: Root

## Option 2 of 2: Share a classified threat assessment.

Button text key: `STH_espionage.9003.b`

**Tooltip:** *Avoids a further cohesion loss and activates Strategic Asset Protection Protocols for 1 year.* (key `STH_espionage.9003.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Strategic Asset Protection Protocols"** for 360 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`) - via option 6 "Expose their interference."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`)
- depth 1: [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`)
- depth 1: [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`) <- **this event**
- depth 1: [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

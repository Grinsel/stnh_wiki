# No harm, no Tribble

- **Type:** Event
- **ID:** `STH_tribbles.3`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.3](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** No harm, no Tribble (text key `STH_tribbles.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribble_quark` ([image](https://www.stnewhorizons.org/pictures/tribbleQuark.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

Our teams have successfully rounded up the Tribbles that were causing such a problem to the planet. Some say they were relocated to a safe harbour, others say they made excellent stuffing, others decided it was best not to ask. Either way the problem has been resolved.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Invasion
  - Remove modifier **"Wild Tribbles Detected"**
  - **The planet:**
    - Remove planet flag *"tribble_invasion"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Crisis
  - Remove modifier **"Wild Tribbles Detected"**
  - **The planet:**
    - Remove planet flag *"tribble_crisis"*

## Options (2)

1. Fine work.
2. Much honour has been won today.

## Option 1 of 2: Fine work.

Button text key: `STH_tribbles.3.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"klingon_empire"* is set

### Effects

- Gain Food +10, Influence +50, Unity +25
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tribble_ship_leader"* is set
  - +50 Add Experience

## Option 2 of 2: Much honour has been won today.

Button text key: `STH_tribbles.3.b`

### Requires

The option can only be picked if:

- Country flag *"klingon_empire"* is set

### Effects

- Gain Food +30, Influence +100, Unity +25
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tribble_ship_leader"* is set
  - +50 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# We Are Legion

- **Type:** Event
- **ID:** `crisis.4145`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4145](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4145)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** We Are Legion (text key `crisis.4145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_victorious_army` ([image](https://www.stnewhorizons.org/pictures/victorious_army.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The \[Root.GetName\] will not be denied. The impressive effects of our unity are undeniable. A deep-seated motivation and hunger for expansion permeates every corner of society, bringing forth astounding advances in combat capabilities and scientific leaps that we could not have anticipated.

What chance does a galaxy full of different opinions, random resource distribution, and clashing interests have against a concord such as the will of the \[Root.GetName\]?!

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

The \[Root.GetName\] will not be denied. More error-prone species accuse us of cruelty as we normalize our behavior towards the patterns of anomaly ID: the Shroud; this is an invalid conclusion based on incomplete data sets. We improve ourselves and the rate of improvement is accelerating.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

The \[Root.GetName\] will not be denied. Our many bodies bristle with renewed vigor and our flesh ripples with potential for the future. Never before have we felt as empowered by our own deeds as in this very moment.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (1)

1. This is the way.

## Option 1 of 1: This is the way.

Button text key: `crisis.4145.a`

**Tooltip:** *New Crisis Perks have been unlocked* (key `new_crisis_perks_tt`)

### Effects

- **The root scope:**
  - **If the following is true:**
    - **Not:** Has **Gestalt Consciousness** ethic
  - **Then do:**
    - **Enable special project:**
      - Name: The Unseen Ripples
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Machine Intelligence**
  - **Then do:**
    - **Enable special project:**
      - Name: The Unseen Ripples
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Hive Mind**
  - **Then do:**
    - **Enable special project:**
      - Name: The Unseen Ripples
      - Owner: ROOT

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

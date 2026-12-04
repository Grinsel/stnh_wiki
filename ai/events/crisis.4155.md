# The Prime Sovereignty

- **Type:** Event
- **ID:** `crisis.4155`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4155](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** The Prime Sovereignty (text key `crisis.4155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_undertaker` ([image](https://www.stnewhorizons.org/pictures/undertaker.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

A great change is coming. The \[Root.GetName\] is on the verge of realizing our supreme goal. Each and every \[Root.GetSpeciesName\] feels it with every fiber of their being - our destiny is at hand.

Our experience - nay, our very history - of forceful expansion still rewards us with new ways to subjugate our enemies and usurp control of a galaxy in turmoil.

Surely those who dare stand against us must see the futility of their whimpering efforts.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Extradimensional alignment potentialities are at 50% of required magnitudes. Projected time until final stage on current trajectory - minimal.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

We can feel the waves of that otherworldly ocean, lapping against our mind. Crashing against the barrier that separates us from greatness. Little remains now but a final exercise in the suffering of others.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (1)

1. One after another, they will yield.

## Option 1 of 1: One after another, they will yield.

Button text key: `crisis.4155.a`

**Tooltip:** *New Crisis Perks have been unlocked* (key `new_crisis_perks_tt`)

### Effects

- **The root scope:**
  - **If the following is true:**
    - **Not:** Has **Gestalt Consciousness** ethic
  - **Then do:**
    - **Enable special project:**
      - Name: Tearing the Fabric
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Machine Intelligence**
  - **Then do:**
    - **Enable special project:**
      - Name: Tearing the Fabric
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Hive Mind**
  - **Then do:**
    - **Enable special project:**
      - Name: Tearing the Fabric
      - Owner: ROOT

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

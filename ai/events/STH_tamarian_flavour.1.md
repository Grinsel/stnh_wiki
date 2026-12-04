# Children of Tama

- **Type:** Event
- **ID:** `STH_tamarian_flavour.1`
- **Listed in:** [Events > STH_tamarian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tamarian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tamarian_flavour&selectedEvent=STH_tamarian_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_tamarian_flavour&selectedEvent=STH_tamarian_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tamarian_flavour` (faction: generic, category: misc, 2 events)
- **Title:** Children of Tama (text key `STH_tamarian_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_tamarian1` ([image](https://www.stnewhorizons.org/pictures/tamarian1.webp))
- **Source file:** `STH_tamarian_flavour_events.txt`

## Description

The dominant Tamarian language appears to be based almost entirely on allegory, referencing mythological and historical people and events from their culture.

Our universal translators are unable to decipher the context behind their communications, and as such we will require an extensive study of their culture in order to understand them.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Species class is **Humanoid**
  - Has Special Project: Tamarian Language Study
- Is not an Assimilator
- Is Infester: **no**
- The capital planet exists
- **For any relation where:**
  - **None of these:**
    - **Reverse Has Relation Flag:**
      - Who: ROOT
      - Flag: Translated
  - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - Remember this as target *"home_planet"*

## Options (2)

1. Fund the study.
2. This is not a priority.

## Option 1 of 2: Fund the study.

Button text key: `STH_tamarian_flavour.1.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 200

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Enable special project:**
    - Name: Tamarian Language Study
    - Location: Event Target:Home Planet
    - Owner: ROOT

## Option 2 of 2: This is not a priority.

Button text key: `STH_tamarian_flavour.1.b`

### Effects

- ***Behind the scenes:***

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

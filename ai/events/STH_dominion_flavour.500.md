# New Subject for the Dominion

- **Type:** Event
- **ID:** `STH_dominion_flavour.500`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.500](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** New Subject for the Dominion (text key `STH_dominion_flavour.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

A new world, \[FROM.GetName\] has aligned themselves with the mighty Dominion, due to their status, we can uplift them to a full Dominion Member with all the privileges and responsibilities to the Founders that demands.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**
- **FROM:**
  - Is not an overlord
  - Is Dominion Member: **no**
  - **None of these:**
    - Country flag *"cardassian_union"* is set
    - Country type is **Science Ship**
    - Country type is **Agency**
    - Country type is **Great House**
    - Country type is **Shipyard**
    - Country flag *"released_empire_dom"* is set
    - Country flag *"new_dom_member"* is set
    - Country flag *"trogoran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Dom.500 Root: \[THIS.GetName\]"*
- **FROM:**
  - *Log: "Dom.500 From: \[THIS.GetName\]"*
  - **Every Subject:**
    - **Set Subject Of:**
      - Who: None

## Options (2)

1. Convert to Dominion Member.
2. Remain at current agreement.

## Option 1 of 2: Convert to Dominion Member.

Button text key: `STH_dominion_flavour.500.a`

### Effects

- *Log: "STH_dominion_flavour.500.a"*
- **FROM:**
  - **Every Subject:**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World
      - Use Demanded Terms: **yes**
      - Allow Instant Negotiation: **no**
  - **Set Subject Of:**
    - Who: From
    - Preset: Dominion Member World
    - Use Demanded Terms: **yes**
    - Allow Instant Negotiation: **no**
  - **Random Agreement:**
    - **Where:**
      - Agreement Preset: Dominion Member World
    - +50 Add Loyalty
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: Dominion Member World
  - **Set Agreement Preset:**
    - Preset: Dominion Member World
    - Apply Terms: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 2: Remain at current agreement.

Button text key: `STH_dominion_flavour.500.b`

### Shows if

The option is only shown if:

- Is player-controlled

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

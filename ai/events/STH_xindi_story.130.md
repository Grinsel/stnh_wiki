# Xindi-Avian Restoration

- **Type:** Event
- **ID:** `STH_xindi_story.130`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.130](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Xindi-Avian Restoration (text key `STH_xindi_story.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindiCouncil1` ([image](https://www.stnewhorizons.org/pictures/xindiCouncil1.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

A generation of Xindi-Avians have been raised to maturity, following the restoration of their race from a cache of frozen eggs found in the ruins of Xindus.

While the other Xindi species have the advantage of preserving at least some of their culture following the exodus, the Avians did not have that luxury. Instead, they have been immersed in Xindi culture as a whole.

Indeed, this new cohort demonstrates little of the factionality that pervades Xindi society.

## Options (3)

1. Settle on \[Root.Capital.GetName\].
2. Settle on a colony world.
3. Make space for the Xindi-Avians.

## Option 1 of 3: Settle on \[Root.Capital.GetName\].

Button text key: `STH_xindi_story.130.a`

### Requires

The option can only be picked if:

- **The root scope -> The capital planet:**
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The capital planet:**
    - Ensure Xindi Avian Exist: **yes**
    - **Create Pop Group:**
      - Species: Event Target:Xindi Avian
  - **The root scope:**
    - Ensure Xindi Council Species Rights: **yes**

## Option 2 of 3: Settle on a colony world.

Button text key: `STH_xindi_story.130.b`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Is not the capital
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The capital planet:**
    - Ensure Xindi Avian Exist: **yes**
  - **Pick a random owned planet:**
    - **Where:**
      - Free housing: more than 0
    - **Create Pop Group:**
      - Species: Event Target:Xindi Avian
  - **The root scope:**
    - Ensure Xindi Council Species Rights: **yes**

## Option 3 of 3: Make space for the Xindi-Avians.

Button text key: `STH_xindi_story.130.c`

### Effects

- **Exclusive Trigger:**
  - **None of the following:**
    - **For any owned planet where:**
      - Free housing: more than 0
- Add Research Option: Xindi Weapon Ship
- ***Behind the scenes:***
  - **The capital planet:**
    - Ensure Xindi Avian Exist: **yes**
  - **Random Owned Pop Group:**
    - **The root scope -> The capital planet:**
      - Ensure Xindi Avian Exist: **yes**
    - Change Species: Event Target:Xindi Avian
  - **The root scope:**
    - Ensure Xindi Council Species Rights: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

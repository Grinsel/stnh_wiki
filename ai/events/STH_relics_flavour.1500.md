# D'Arsay Archive

- **Type:** Event
- **ID:** `STH_relics_flavour.1500`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1500](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** D'Arsay Archive (text key `STH_relics_flavour.1500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayMasaka` ([image](https://www.stnewhorizons.org/pictures/darsayMasaka.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

This mask serves as a reminder of when the D'Arsay Archive attempted to reactivate and restore the ancient D'Arsay civilisation thought lost millenia ago.

What can the archive do for us now?

## Options (3)

1. Scour the archive data, we can learn much.
2. Offer subsidies for a festival in remembrance.
3. Find a weapon we can use.

## Option 1 of 3: Scour the archive data, we can learn much.

Button text key: `STH_relics_flavour.1500.a`

### Effects

- **Randomly choose one of:**
  - **2:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Physics Research
  - **2:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Society Research
  - **2:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Engineering Research

## Option 2 of 3: Offer subsidies for a festival in remembrance.

Button text key: `STH_relics_flavour.1500.b`

### Requires

The option can only be picked if:

- Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Materialist** ethic OR Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic
- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 99

### Effects

- Medium Fixed Latinum Cost: **yes**
- Apply modifier **"The Waxing Cycle: Masaka"** for 1800 days

## Option 3 of 3: Find a weapon we can use.

Button text key: `STH_relics_flavour.1500.c`

### Requires

The option can only be picked if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

### Effects

- **Large Scaling Research Reward:**
  - Research Type: Physics Research

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

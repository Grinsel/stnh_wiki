# Orb Examination

- **Type:** Event
- **ID:** `STH_relic_hunters.2200`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.2200](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.2200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Orb Examination (text key `STH_relic_hunters.2200.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_innerLight2` ([image](https://www.stnewhorizons.org/pictures/innerLight2.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Orb has been brought forth for \[Root.GetRulerName\]'s examination. After an intense series of visions, filled with disjointed images and cryptic statements by people from \[Root.GetRulerName\]'s life, \[Root.Leader.GetSheHe\] emerges from the Orb experience with a greater sense of clarity.

**Condition** (this text is used if):

- **Any one of:**
  - **The species:**
    - Is Telepathic: **yes**
  - **None of the following:**
    - **The species:**
      - Has No Psionic Potential: **yes**

## Description variant 2 of 2

The Orb has been brought forth for a series of scientific experiments, but our researchers are still unable to explain what it is made of or what it does.They have, however, gathered valuable data which will be useful in a variety of scientific pursuits.

**Condition** (this text is used if):

- **None of these:**
  - **The species:**
    - Is Telepathic: **yes**
  - **None of the following:**
    - **The species:**
      - Has No Psionic Potential: **yes**

## Options (1)

1. Return the Orb to the vault.

## Option 1 of 1: Return the Orb to the vault.

Button text key: `STH_relic_hunters.2200.a`

### Effects

- **If the following is true:**
  - **Any one of:**
    - **The species:**
      - Is Telepathic: **yes**
    - **None of the following:**
      - **The species:**
        - Has No Psionic Potential: **yes**
- **Then do:**
  - **If the following is true:**
    - Last Activated Relic: Orb of Contemplation
  - **Then do:**
    - Apply modifier **"Orb of Contemplation"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Memory
  - **Then do:**
    - Apply modifier **"Orb of Memory"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Peace
  - **Then do:**
    - Apply modifier **"Orb of Peace"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Prophecy
  - **Then do:**
    - Apply modifier **"Orb of Prophecy and Change"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Souls
  - **Then do:**
    - Apply modifier **"Orb of Souls"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Time
  - **Then do:**
    - Apply modifier **"Orb of Time"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Unity
  - **Then do:**
    - Apply modifier **"Orb of Unity"** for 600 days
  - **Otherwise, if:**
    - Last Activated Relic: Orb of Wisdom
  - **Then do:**
    - Apply modifier **"Orb of Wisdom"** for 600 days
- **Otherwise:**
  - **The owner:**
    - **Small Scaling Research Reward:**
      - Research Type: Physics Research
  - **The owner:**
    - **Small Scaling Research Reward:**
      - Research Type: Engineering Research
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 600 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

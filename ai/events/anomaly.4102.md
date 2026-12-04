# The Rulers of the Water Plains

- **Type:** Event
- **ID:** `anomaly.4102`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4102](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Rulers of the Water Plains (text key `anomaly.4100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_continental` ([image](https://www.stnewhorizons.org/pictures/continental_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Approaching the animals have yielded results! They appear to have psionic capabilities, able to communicate with each other, and us, via telepathy.

They wish to be free, roam the land and eat of its fruits. We would have their support, as fellow creatures of the cosmos, if we simply allow them their space and leave their food sources untouched.

Positive stories of how this situation was resolved is bound to spread to the general populace.

## Options (2)

1. Splendid!
2. We need the food for ourselves.

## Option 1 of 2: Splendid!

Button text key: `SPLENDID`

### Effects

- **The source (3rd level):**
  - Apply modifier **"Willing Animal Labor"** for -1 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Positive Media Coverage"**
    - Apply modifier **"Very Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - **None of these:**
      - Has active modifier **Extremely Negative Media Coverage**
      - Has active modifier **Very Negative Media Coverage**
      - Has active modifier **Negative Media Coverage**
      - Has active modifier **Positive Media Coverage**
      - Has active modifier **Very Positive Media Coverage**
      - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Apply modifier **"Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Negative Media Coverage"**
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Negative Media Coverage"**
    - Apply modifier **"Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Negative Media Coverage"**
    - Apply modifier **"Very Negative Media Coverage"** for 7200 days

## Option 2 of 2: We need the food for ourselves.

Button text key: `anomaly.4102.b`

### Effects

- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Positive Media Coverage"**
    - Apply modifier **"Very Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - **None of these:**
      - Has active modifier **Extremely Negative Media Coverage**
      - Has active modifier **Very Negative Media Coverage**
      - Has active modifier **Negative Media Coverage**
      - Has active modifier **Positive Media Coverage**
      - Has active modifier **Very Positive Media Coverage**
      - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Apply modifier **"Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Negative Media Coverage"**
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Negative Media Coverage"**
    - Apply modifier **"Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Negative Media Coverage"**
    - Apply modifier **"Very Negative Media Coverage"** for 7200 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4066`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4066](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4066)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Depending on:**
    - Trigger: Has Technology
    - **Gouge Mining:**
      - We managed to stop the excavator before it broke down. Sadly it is close to our own designs, and we can't really learn anything new from it. Thankfully the depths it carved out into the rock will make it easier to find valuable minerals.
    - **Fail text:**
      - We managed to stop the excavator before it broke down. It's a remarkable piece of machinery, with a smooth surface covered in diamonds. At first glance the whole drill seems like one solid piece, but it's simply so well put together that you cannot notice the grooves and joints. Our engineers will be able to reverse engineer some of this technology.

## Options (3)

1. Excellent.
2. Excellent.
3. OK

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Gouge Mining**

### Effects

- **The owner:**
  - **If the following is true:**
    - Has Tech Option: Gouge Mining
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Gouge Mining
      - +0.5 Progress
  - **Otherwise:**
    - Add Research Option: Gouge Mining
    - **Add Tech Progress:**
      - Tech: Gouge Mining
      - +0.25 Progress

## Option 2 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Gouge Mining**
  - **Not:** Has researched **Gouge Mining**

### Effects

- **The owner:**
  - **If the following is true:**
    - Has Tech Option: Gouge Mining
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Gouge Mining
      - +0.4 Progress
  - **Otherwise:**
    - Add Research Option: Gouge Mining
    - **Add Tech Progress:**
      - Tech: Gouge Mining
      - +0.2 Progress

## Option 3 of 3: OK

Button text key: `OK`

**Tooltip:** *Adds resources to \[From.From.From.GetName\]: +3* (key `anomaly.4066.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Gouge Mining**

### Effects

- **The source:**
  - **The source's source:**
    - ***Behind the scenes:***
      - Add deposit: **Ancient Mine**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

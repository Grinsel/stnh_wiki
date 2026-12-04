# Lurking in the Dark

- **Type:** Event
- **ID:** `anomaly.4117`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4117](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4117)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Lurking in the Dark (text key `anomaly.4115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_interior_battle` ([image](https://www.stnewhorizons.org/pictures/interior_battle.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our rescue force has been successful in gunning down the beast aboard the \[From.From.GetName\]. Sadly they didn't make it in time to save Science Officer \[From.From.GetLeaderName\] who died while trying to protect the crew.

At least the ship is intact and the crew says they can go back to work soon. Our homeworld becomes abuzz about our military's bravery in handling the situation.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

Our rescue force has been successful in gunning down the beast aboard the \[From.From.GetName\]. Unfortunately, they didn't make it in time to save Science Officer \[From.From.GetLeaderName\], who took terminal damage while trying to protect the crew units.

At least the ship is intact and the crew informs us they can resume normal functions soon. Our homeworld's circuits are abuzz with updates on our military's efficacy in handling the situation.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Options (2)

1. Unfortunate.
2. Unfortunate.

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *Lose the ship's Science Leader. Your Empire gains the Inspired Army Recruits modifier.* (key `anomaly.4117.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned ship:**
      - **Where:**
        - **The fleet:**
          - Fleet flag *"monster_infested_ship"* is set
      - Set Disabled: **no**
      - **Kill leader:**
        - Class: Scientist
        - Show Notification: **no**
      - **The fleet:**
        - Remove fleet flag *"monster_infested_ship"*
    - Apply modifier **"Inspired Army Recruits"** for 360 days

## Option 2 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *Lose the ship's Science Leader. Your Empire gains the Focused Army Unit Assemblers modifier.* (key `anomaly.4117.a.mach.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned ship:**
      - **Where:**
        - **The fleet:**
          - Fleet flag *"monster_infested_ship"* is set
      - Set Disabled: **no**
      - **Kill leader:**
        - Class: Scientist
        - Show Notification: **no**
      - **The fleet:**
        - Remove fleet flag *"monster_infested_ship"*
    - Apply modifier **"Focused Army Unit Assemblers"** for 360 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

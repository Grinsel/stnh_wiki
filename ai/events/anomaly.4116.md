# Lurking in the Dark

- **Type:** Event
- **ID:** `anomaly.4116`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4116](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4116)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Lurking in the Dark (text key `anomaly.4115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our rescue force has been successful in gunning down the beast aboard the \[From.From.GetName\]. Science Officer \[From.From.GetLeaderName\] and the team are rather traumatized, but assure that they are still fit for duty. Their appreciation of the soldiers saving them goes viral and we can already see a boost in new enlistees.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

Our rescue force has been successful in gunning down the beast aboard the \[From.From.GetName\]. Science Officer \[From.From.GetLeaderName\] and the team have sustained negligible damage, and are still fit for duty. The success of our armed units in dispatching the organic menace has roused renewed focus among the assembly yards responsible for their construction.

As a result, we are noting an increase in combat unit build-speed and motivation software effectuality.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Options (2)

1. A proud day for the navy!
2. A proud day for the navy!

## Option 1 of 2: A proud day for the navy!

Button text key: `anomaly.4116.a`

**Tooltip:** *Your Empire gains the Inspired Army Recruits modifier.* (key `anomaly.4116.a.tooltip`)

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
      - **The fleet:**
        - Remove fleet flag *"monster_infested_ship"*
    - Apply modifier **"Inspired Army Recruits"** for 360 days

## Option 2 of 2: A proud day for the navy!

Button text key: `anomaly.4116.a`

**Tooltip:** *Your Empire gains the Focused Army Unit Assemblers modifier.* (key `anomaly.4116.a.mach.tooltip`)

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
      - **The fleet:**
        - Remove fleet flag *"monster_infested_ship"*
    - Apply modifier **"Focused Army Unit Assemblers"** for 360 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

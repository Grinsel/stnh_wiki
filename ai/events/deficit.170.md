# Spiralling Deficits

- **Type:** Event
- **ID:** `deficit.170`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.170](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.170)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Spiralling Deficits (text key `deficit.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_deficit` ([image](https://www.stnewhorizons.org/pictures/bankruptcy.webp))
- **Source file:** `situation_deficit_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Owner.GetFinancialAdvisorAgencyCap\] is getting increasingly concerned about the alloy shortage befalling our empire. Failure to recoup our expenses will bring widespread disruptions to our industry sector.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Machine Empire

## Description variant 2 of 2

Budget warning: alloy expenditures surpassing expenditures for multiple subsequent months. Failure to resolve the shortage will bring widespread disruptions to our industry sector.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - Is not a Machine Empire
  - **Then do:**
    - **Ordered Owned Planet:**
      - **Where:**
        - **Any Owned Pop Group:**
          - Sth Is Shackled Synthetic: OR Is Non Sapient Robot:
      - Order By: Value:Num Non Sapient Robots On Planet
      - +0 Position
      - Remember this as target *"robots_planet"*
      - **Target "robots planet":**
        - **Count Robots To Recycle:**
          - +100 ALLOYS
  - **Otherwise:**
    - **Ordered Owned Planet:**
      - **Where:**
        - **Any Owned Pop Group:**
          - Is Robot Pop Group: **yes**
      - Order By: Trigger:Pop Amount
      - +0 Position
      - Remember this as target *"robots_planet"*
      - **Target "robots planet":**
        - **Count Robots To Recycle:**
          - +100 ALLOYS

## Options (3)

1. Scrap robots on \[robots_planet.GetName\] for parts.
2. Consolidate. Recycle. Dismantle droids on \[robots_planet.GetName\].
3. Everything is going according to plan.

## Option 1 of 3: Scrap robots on \[robots_planet.GetName\] for parts.

Button text key: `deficit.170.A`

**Tooltip:** *Dismantle all robots on \[robots_planet.GetName\] ( \[robots_planet.recycled_robots\] Drones) to gain \[robots_planet.total_alloys_gained\] Alloys* (key `deficit.170.A.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Is not a Machine Empire
- Target "robots planet" exists

### Effects

- ***Behind the scenes:***
  - **Target "robots planet":**
    - **Every Owned Pop Group:**
      - **Where:**
        - Sth Is Shackled Synthetic: OR Is Non Sapient Robot:
      - Kill Single Pop: **yes**
  - **The owner:**
    - Gain Alloys +1, Mult event_target:robots_planet.total_alloys_gained

## Option 2 of 3: Consolidate. Recycle. Dismantle droids on \[robots_planet.GetName\].

Button text key: `deficit.170.B`

**Tooltip:** *Dismantle half of the population on \[robots_planet.GetName\] ( \[robots_planet.recycled_robots\] Drones) to gain \[robots_planet.total_alloys_gained\] Alloys* (key `deficit.170.B.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Is a Machine Empire
- Target "robots planet" exists

### Effects

- ***Behind the scenes:***
  - **Target "robots planet":**
    - **Repeat while:**
      - Count: Recycled Robots 100
      - **Random Owned Pop Group:**
        - **Where:**
          - Is Robot Pop Group: **yes**
        - Kill Single Pop: **yes**
  - **The owner:**
    - Gain Alloys +1, Mult event_target:robots_planet.total_alloys_gained

## Option 3 of 3: Everything is going according to plan.

Button text key: `deficit.100.C`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

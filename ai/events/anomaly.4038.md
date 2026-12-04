# Fire of the Furnace

- **Type:** Event
- **ID:** `anomaly.4038`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4038](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4038)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Fire of the Furnace (text key `anomaly.4035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Depending on:**
    - Trigger: Has Technology
    - **Fail text:**
      - Eureka! Science Officer \[Root.GetLeaderName\] has found that the star is formed around a miniscule wormhole, which has ripped open a dimensional rift. Rays from this other dimension has replaced the need of cosmic rays in spallation, the process of supernovae radiation reducing the beryllium-8 created in stars into a stable element. The star is thus unique in its fusion capabilities. Thanks to this discovery our scientists will be able to research new technology!

## Options (4)

1. The mysteries of the universe are slowly revealed.
2. The mysteries of the universe are slowly revealed.
3. The mysteries of the universe are slowly revealed.
4. The mysteries of the universe are slowly revealed.

## Option 1 of 4: The mysteries of the universe are slowly revealed.

Button text key: `anomaly.4038.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Early Fusion Power**

### Effects

- **The owner:**
  - End event chain: *"star_power_chain"*
  - **If the following is true:**
    - Has Tech Option: Early Fusion Power
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Early Fusion Power
      - +0.8 Progress
  - **Otherwise:**
    - Add Research Option: Early Fusion Power
    - **Add Tech Progress:**
      - Tech: Early Fusion Power
      - +0.4 Progress
  - ***Behind the scenes:***
    - Remove country flag *"finished_star_power_chain"*

## Option 2 of 4: The mysteries of the universe are slowly revealed.

Button text key: `anomaly.4038.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Early Fusion Power**
  - **Not:** Has researched **Inertial Electrostatic Confinement**

### Effects

- **The owner:**
  - End event chain: *"star_power_chain"*
  - **If the following is true:**
    - Has Tech Option: Inertial Electrostatic Confinement
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.75 Progress
  - **Otherwise:**
    - Add Research Option: Inertial Electrostatic Confinement
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.37 Progress
  - ***Behind the scenes:***
    - Remove country flag *"finished_star_power_chain"*

## Option 3 of 4: The mysteries of the universe are slowly revealed.

Button text key: `anomaly.4038.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Inertial Electrostatic Confinement**
  - **Not:** Has researched **Inertial Electrostatic Confinement**

### Effects

- **The owner:**
  - End event chain: *"star_power_chain"*
  - **If the following is true:**
    - Has Tech Option: Inertial Electrostatic Confinement
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.7 Progress
  - **Otherwise:**
    - Add Research Option: Inertial Electrostatic Confinement
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.35 Progress
  - ***Behind the scenes:***
    - Remove country flag *"finished_star_power_chain"*

## Option 4 of 4: The mysteries of the universe are slowly revealed.

Button text key: `anomaly.4038.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Inertial Electrostatic Confinement**
  - **Not:** Has researched **Inertial Electrostatic Confinement**

### Effects

- **The owner:**
  - End event chain: *"star_power_chain"*
  - **If the following is true:**
    - Has Tech Option: Inertial Electrostatic Confinement
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.6 Progress
  - **Otherwise:**
    - Add Research Option: Inertial Electrostatic Confinement
    - **Add Tech Progress:**
      - Tech: Inertial Electrostatic Confinement
      - +0.3 Progress
  - ***Behind the scenes:***
    - Remove country flag *"finished_star_power_chain"*

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `star_power_chain`

- **Title:** none in the data
- **Counters:** `systems_visited_poi` (goal 2)
- **Picture:** `GFX_evt_star_yellow`
- **Source file:** `00_event_chains_3.txt`
- **Other events referring to it (2):** [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4035.md) (`anomaly.4035`), [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Change federation type

- **Type:** Event
- **ID:** `federations.type`
- **Listed in:** [Events > federations](https://www.stnewhorizons.org/ai/events/groups/federations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.type](https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.type)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `federations` (faction: federation, category: misc, 10 events)
- **Title:** Change federation type (as shown in the wiki's event list; text key `Change federation type`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_zro_1` ([image](https://www.stnewhorizons.org/pictures/zro_1.webp))
- **Source file:** `federations_events_1.txt`

## Description

Fluffy

## Trigger Conditions

The event can only fire if:

- *Never*

## Options (6)

1. Galactic Union
2. Trade League
3. Research Cooperative
4. Martial Alliance
5. Hegemony
6. Nevermind.

## Option 1 of 6: Galactic Union

Button text key: `default_federation`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The federation:**
  - **Not:** Has Federation Type: Galactic Union

### Effects

- **The federation:**
  - Set Federation Type: Galactic Union

## Option 2 of 6: Trade League

Button text key: `trade_federation`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The federation:**
  - **Not:** Has Federation Type: Trade League

### Effects

- **The federation:**
  - Set Federation Type: Trade League

## Option 3 of 6: Research Cooperative

Button text key: `research_federation`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The federation:**
  - **Not:** Has Federation Type: Research Cooperative

### Effects

- **The federation:**
  - Set Federation Type: Research Cooperative

## Option 4 of 6: Martial Alliance

Button text key: `military_federation`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The federation:**
  - **Not:** Has Federation Type: Martial Alliance

### Effects

- **The federation:**
  - Set Federation Type: Martial Alliance

## Option 5 of 6: Hegemony

Button text key: `hegemony_federation`

### Shows if

The option is only shown if:

- Has Federation: **yes**
- **The federation:**
  - **Not:** Has Federation Type: Hegemony

### Effects

- **The federation:**
  - Set Federation Type: Hegemony

## Option 6 of 6: Nevermind.

Button text key: `sth_nevermind`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

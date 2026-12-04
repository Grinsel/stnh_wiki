# sth_start.51

- **Type:** Event
- **ID:** `sth_start.51`
- **Listed in:** [Events > sth_start](groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.51](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.51"*
- **For every system:**
  - **Where:**
    - Star flag *"remakeSystem"* is set
  - **Every System Planet:**
    - **If the following is true:**
      - Set variable *"planetPosition"* = 1
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] I
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 2
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] II
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 3
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] III
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 4
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] IV
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 5
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] V
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 6
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] VI
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 7
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] VII
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 8
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] VIII
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 9
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] IX
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 10
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] X
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 11
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] XI
        - Variable String: \[Solar System.GetName\]
    - **Otherwise, if:**
      - Set variable *"planetPosition"* = 12
    - **Then do:**
      - **Rename:**
        - Key: \[solar_system.GetName\] XII
        - Variable String: \[Solar System.GetName\]

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Triggered By (9)

Events that fire this event:

- [`sth_pulse.400`](sth_pulse.400.md) - via its own effects (not a specific option)
- [`sth_start.70`](sth_start.70.md) - via its own effects (not a specific option)
- [`sth_start.71`](sth_start.71.md) - via its own effects (not a specific option)
- [`sth_start.72`](sth_start.72.md) - via its own effects (not a specific option)
- [`sth_start.74`](sth_start.74.md) - via its own effects (not a specific option)
- [`sth_start.75`](sth_start.75.md) - via its own effects (not a specific option)
- [`sth_start.76`](sth_start.76.md) - via its own effects (not a specific option)
- [`sth_start.700`](sth_start.700.md) - via its own effects (not a specific option)
- [`sth_start.770`](sth_start.770.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](STH_tng.6.md)
- depth 1: [`STH_tng.1`](STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](sth_pulse.400.md)
- depth 4: [`sth_start.51`](sth_start.51.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)

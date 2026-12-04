# Incoming Transmission

- **Type:** Event
- **ID:** `STH_undine_crisis.101`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.101](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

The weak shall perish!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Sth Undine**
  - Remember this as target *"undine"*
  - Trigger event [STH_fix.29](https://www.stnewhorizons.org/ai/events/STH_fix.29.md) after 10 days
  - Add Research Option: Undine Planet Killer
  - Add Research Option: Planet Ravager
  - Apply modifier **"Undine Biological Superiority"** for -1 days
  - **Add Casus Belli:**
    - Type: Cb Undine Purge
    - Who: Event Target:BorgCollective
    - `days = 600`
- Remember this as target *"undine_target_non_n"*

## Options (4)

1. State your identity.
2. Who are you?
3. End transmission.
4. End transmission.

## Option 1 of 4: State your identity.

Button text key: `STH_undine_crisis.100.a`

### Shows if

The option is only shown if:

- Is Borg Empire: **yes**

### Effects

- **Response text:** We are Undine. You have invaded our realm, damaged our space. You must be purged.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Who are you?

Button text key: `STH_undine_crisis.100.b`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

### Effects

- **Response text:** We are Undine, and your realm must be purged.
- *Dialog only - no gameplay effects*

## Option 3 of 4: End transmission.

Button text key: `STH_undine_crisis.100.c`

### Shows if

The option is only shown if:

- Is Borg Empire: **yes**

### Effects

- **Randomly choose one of:**
  - **10:**
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - **For any country where:**
        - Country flag *"the_borg_collective"* is set
        - Used Naval Capacity Percent: at least 70
    - **Pick a random country:**
      - **Where:**
        - Country flag *"undine_vanguard"* is set
      - Trigger event [STH_undine_crisis.102](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.102.md) after 30 days (random delay up to 5 days)

### Triggers events

- [`STH_undine_crisis.102`](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.102.md)

## Option 4 of 4: End transmission.

Button text key: `STH_undine_crisis.100.d`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Activate Crisis Progression: Nemesis Path
  - Set Ai Personality: Became The Crisis
  - Set country flag *"undine_crisis"*
  - **Add Casus Belli:**
    - Type: Cb Undine Purge
    - Who: THIS
    - `days = 600`

### Flags set

`undine_crisis`

## Triggered By (1)

Events that fire this event:

- [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`) - via option 1 "Interesting."

## Triggers (2)

Events this event fires:

- [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md) - from the event's own effects (not a specific option)
- [`STH_undine_crisis.102`](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.102.md) - from option 3

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`) <- **this event**

## Flags set by this event

`undine_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

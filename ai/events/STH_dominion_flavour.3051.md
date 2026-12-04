# Solid Workings

- **Type:** Event
- **ID:** `STH_dominion_flavour.3051`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3051](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3051)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Solid Workings (text key `STH_dominion_flavour.3051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The time has come to retrieve our valuable Provincial Governor from the \[From.GetName\]. The disturbances and ripples in the Great Link indicate that the ripples have been smoothed somewhat. There will always be a requirement for our steadying presence amongst the solids.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"JemHadarAdmiral"* is set
    - Remember this as target *"JemHadarAdmiral"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"JemHadarGeneral"* is set
    - Remember this as target *"JemHadarGeneral"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"VortaGovernor"* is set
    - Remember this as target *"VortaGovernor"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"VortaScientist"* is set
    - Remember this as target *"VortaScientist"*

## Options (5)

1. Retrieve Admiral \[JemHadarAdmiral.GetName\].
2. Retrieve General \[JemHadarGeneral.GetName\].
3. Retrieve Governor \[VortaGovernor.GetName\].
4. Retrieve Scientist \[VortaScientist.GetName\].
5. Back.

## Option 1 of 5: Retrieve Admiral \[JemHadarAdmiral.GetName\].

Button text key: `STH_dominion_flavour.3051.a`

**Tooltip:** *Retrieves your Admiral from their position with the \[from.GetName\].* (key `STH_dominion_flavour.3051.a.tooltip`)

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader flag *"JemHadarAdmiral"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Remove modifier **"Naval Attache Provincial Governor"**
    - Remove modifier **"Naval Attache Provincial Governor"**
    - **Target "JemHadarAdmiral":**
      - Exile leader as: JemHadarAdmiral
  - **Clone a leader:**
    - Class: Commander
    - **Target:** event_target:JemHadarAdmiral
    - **Effect:**
      - Remove leader flag *"JemHadarAdmiral"*
      - **Target "JemHadarAdmiral":**
        - **Kill leader:**
          - Show Notification: **no**

## Option 2 of 5: Retrieve General \[JemHadarGeneral.GetName\].

Button text key: `STH_dominion_flavour.3051.b`

**Tooltip:** *Retrieves your General from their position with the \[from.GetName\].* (key `STH_dominion_flavour.3051.b.tooltip`)

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader flag *"JemHadarGeneral"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Remove modifier **"Army Attache Provincial Governor"**
    - Remove modifier **"Army Attache Provincial Governor"**
    - **Target "JemHadarGeneral":**
      - Exile leader as: JemHadarGeneral
  - **Clone a leader:**
    - Class: Commander
    - **Target:** event_target:JemHadarGeneral
    - **Effect:**
      - Remove leader flag *"JemHadarGeneral"*
      - **Target "JemHadarGeneral":**
        - **Kill leader:**
          - Show Notification: **no**

## Option 3 of 5: Retrieve Governor \[VortaGovernor.GetName\].

Button text key: `STH_dominion_flavour.3051.c`

**Tooltip:** *Retrieves your Governor from their position with the \[from.GetName\].* (key `STH_dominion_flavour.3051.c.tooltip`)

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader flag *"VortaGovernor"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Remove modifier **"Chief Executive Officer Provincial Governor"**
    - Remove modifier **"Chief Administrator Provincial Governor"**
    - **Target "VortaGovernor":**
      - Exile leader as: VortaGovernor
  - **Clone a leader:**
    - Class: Official
    - **Target:** event_target:VortaGovernor
    - **Effect:**
      - Remove leader flag *"VortaGovernor"*
      - **Target "VortaGovernor":**
        - **Kill leader:**
          - Show Notification: **no**

## Option 4 of 5: Retrieve Scientist \[VortaScientist.GetName\].

Button text key: `STH_dominion_flavour.3051.d`

**Tooltip:** *Retrieves your Scientist from their position with the \[from.GetName\].* (key `STH_dominion_flavour.3051.d.tooltip`)

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader flag *"VortaScientist"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Remove modifier **"Proctor Provincial Governor"**
    - Remove modifier **"Proctor Provincial Governor"**
    - **Target "VortaScientist":**
      - Exile leader as: VortaScientist
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:VortaScientist
    - **Effect:**
      - Remove leader flag *"VortaScientist"*
      - **Target "VortaScientist":**
        - **Kill leader:**
          - Show Notification: **no**

## Option 5 of 5: Back.

Button text key: `STH_dominion_flavour.3051.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md)

### Triggers events

- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`)

## Triggered By (1)

Events that fire this event:

- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - via option 9 "Retrieve Provincial Governor from the \[from.GetName\]."

## Triggers (1)

Events this event fires:

- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)
- depth 13: [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)
- depth 14: [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`)
- depth 15: [Solid Workings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3051.md) (`STH_dominion_flavour.3051`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

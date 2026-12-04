# A Solid Cog

- **Type:** Event
- **ID:** `STH_dominion_flavour.3050`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3050](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** A Solid Cog (text key `STH_dominion_flavour.3050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Projections, charts, and figures - the lecture of the Vorta goes on and on, but we do not need their information. We can feel the disturbance and ripples in the Great Link that indicates something is not well. Beyond the figures, we know deep down that there is something fundamentally wrong in the \[From.GetName\] government.

We do not know if it is sheer incompetence, inefficiency, or graft, but it is clear that actions must be taken. The Great Link has decided - we will appoint a Provincial Governor that we can trust to oversee the \[From.GetName\] and return them to the fold as functioning cogs in our great Dominion.

Assigning a Provincial Governor to a Dominion member will remove the selected leader from your roster. For as long as it is assigned, the Dominion member will get a significant buff, dependant on the kind of leader you will assign. Only Vorta or Jem'Hadar leaders may be used as Provincial Governors.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **The species:**
      - Species class is **Gene-Engineered**
  - Remember this as target *"JemHadarAdmiral"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Military Leader: **yes**
    - **The species:**
      - Species class is **Gene-Engineered**
  - Remember this as target *"JemHadarGeneral"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
    - **The species:**
      - Species class is **Gene-Engineered**
  - Remember this as target *"VortaGovernor"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - **The species:**
      - Species class is **Gene-Engineered**
  - Remember this as target *"VortaScientist"*

## Options (11)

1. Send Admiral \[JemHadarAdmiral.GetName\] to the \[From.GetName\].
2. Requires a Jem'Hadar Admiral.
3. Send General \[JemHadarGeneral.GetName\] to the \[From.GetName\].
4. Requires a Jem'Hadar General.
5. Send Governor \[VortaGovernor.GetName\] to the \[From.GetName\].
6. Requires a Vorta Governor.
7. Send Scientist \[VortaScientist.GetName\] to the \[From.GetName\].
8. Requires a Vorta Scientist.
9. Retrieve Provincial Governor from the \[from.GetName\].
10. Revise List.
11. Back.

## Option 1 of 11: Send Admiral \[JemHadarAdmiral.GetName\] to the \[From.GetName\].

Button text key: `STH_dominion_flavour.3050.a`

**Tooltip:** *You can assign a Jem'Hadar Admiral as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Admiral will gain the Naval Attache buff. Provincial Governor - Naval Attache Ship Damage: +10% Shield Health: +10% Ship Health: +10%* (key `STH_dominion_flavour.3050.a.tooltip`)

### Requires

The option can only be picked if:

- You can assign a Jem'Hadar Admiral as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Admiral will gain the Naval Attache buff. Provincial Governor - Naval Attache Ship Damage: +10% Shield Health: +10% Ship Health: +10%
- The source exists
- Target "JemHadarAdmiral" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarAdmiral"* is set

### Shows if

The option is only shown if:

- Target "JemHadarAdmiral" exists

### Effects

- ***Behind the scenes:***
  - **Target "JemHadarAdmiral":**
    - Set leader flag *"JemHadarAdmiral"*
    - Exile leader as: JemHadarAdmiral
  - **The source:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Ship class is **Military Ship**
      - **If the following is true:**
        - The leader exists
      - **Then do:**
        - **The leader:**
          - Unassign leader
      - Remember this as target *"MemberStateFleet"*
    - **Target "MemberStateFleet":**
      - Set Leader: JemHadarAdmiral
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Apply modifier **"Naval Attache Provincial Governor"** for -1 days
    - **Otherwise:**
      - Apply modifier **"Naval Attache Provincial Governor"** for -1 days

### Flags set

`JemHadarAdmiral`

## Option 2 of 11: Requires a Jem'Hadar Admiral.

Button text key: `STH_dominion_flavour.3050.a2`

### Requires

The option can only be picked if:

- You can assign a Jem'Hadar Admiral as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Admiral will gain the Naval Attache buff. Provincial Governor - Naval Attache Ship Damage: +10% Shield Health: +10% Ship Health: +10%
- The source exists
- Target "JemHadarAdmiral" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarAdmiral"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Target "JemHadarAdmiral" exists
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarAdmiral"* is set

## Option 3 of 11: Send General \[JemHadarGeneral.GetName\] to the \[From.GetName\].

Button text key: `STH_dominion_flavour.3050.b`

**Tooltip:** *You can assign a Jem'Hadar General as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The General will gain the Military Attache buff. Provincial Governor - Military Attache Army Damage: +33% Army Health: +33%* (key `STH_dominion_flavour.3050.b.tooltip`)

### Requires

The option can only be picked if:

- You can assign a Jem'Hadar General as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The General will gain the Military Attache buff. Provincial Governor - Military Attache Army Damage: +33% Army Health: +33%
- The source exists
- Target "JemHadarGeneral" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarGeneral"* is set

### Shows if

The option is only shown if:

- Target "JemHadarGeneral" exists

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Clone a leader:**
      - Class: Commander
      - **Target:** event_target:JemHadarGeneral
      - **Effect:**
        - Set leader flag *"JemHadarGeneral"*
        - **Target "JemHadarGeneral":**
          - **Kill leader:**
            - Show Notification: **no**
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Apply modifier **"Army Attache Provincial Governor"** for -1 days
    - **Otherwise:**
      - Apply modifier **"Army Attache Provincial Governor"** for -1 days

### Flags set

`JemHadarGeneral`

## Option 4 of 11: Requires a Jem'Hadar General.

Button text key: `STH_dominion_flavour.3050.b2`

### Requires

The option can only be picked if:

- You can assign a Jem'Hadar General as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The General will gain the Military Attache buff. Provincial Governor - Military Attache Army Damage: +33% Army Health: +33%
- The source exists
- Target "JemHadarGeneral" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarGeneral"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Target "JemHadarGeneral" exists
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"JemHadarGeneral"* is set

## Option 5 of 11: Send Governor \[VortaGovernor.GetName\] to the \[From.GetName\].

Button text key: `STH_dominion_flavour.3050.c`

**Tooltip:** *You can assign a Vorta Governor as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Governor will gain the Chief Administrator buff. Provincial Governor - Chief Administrator Minerals: +15% Energy: +15%* (key `STH_dominion_flavour.3050.c.tooltip`)

### Requires

The option can only be picked if:

- You can assign a Vorta Governor as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Governor will gain the Chief Administrator buff. Provincial Governor - Chief Administrator Minerals: +15% Energy: +15%
- The source exists
- Target "VortaGovernor" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaGovernor"* is set

### Shows if

The option is only shown if:

- Target "VortaGovernor" exists

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Clone a leader:**
      - Class: Official
      - **Target:** event_target:VortaGovernor
      - **Effect:**
        - Set leader flag *"VortaGovernor"*
        - **Target "VortaGovernor":**
          - **Kill leader:**
            - Show Notification: **no**
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Apply modifier **"Chief Executive Officer Provincial Governor"** for -1 days
    - **Otherwise:**
      - Apply modifier **"Chief Administrator Provincial Governor"** for -1 days

### Flags set

`VortaGovernor`

## Option 6 of 11: Requires a Vorta Governor.

Button text key: `STH_dominion_flavour.3050.c2`

### Requires

The option can only be picked if:

- You can assign a Vorta Governor as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Governor will gain the Chief Administrator buff. Provincial Governor - Chief Administrator Minerals: +15% Energy: +15%
- The source exists
- Target "VortaGovernor" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaGovernor"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Target "VortaGovernor" exists
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaGovernor"* is set

## Option 7 of 11: Send Scientist \[VortaScientist.GetName\] to the \[From.GetName\].

Button text key: `STH_dominion_flavour.3050.d`

**Tooltip:** *You can assign a Vorta Scientist as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Scientist will gain the Proctor buff. Provincial Governor - Proctor Global Research: +15%* (key `STH_dominion_flavour.3050.d.tooltip`)

### Requires

The option can only be picked if:

- You can assign a Vorta Scientist as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Scientist will gain the Proctor buff. Provincial Governor - Proctor Global Research: +15%
- The source exists
- Target "VortaScientist" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaScientist"* is set

### Shows if

The option is only shown if:

- Target "VortaScientist" exists

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Clone a leader:**
      - Class: Scientist
      - **Target:** event_target:VortaScientist
      - **Effect:**
        - Set leader flag *"VortaScientist"*
        - **Target "VortaScientist":**
          - **Kill leader:**
            - Show Notification: **no**
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Apply modifier **"Proctor Provincial Governor"** for -1 days
    - **Otherwise:**
      - Apply modifier **"Proctor Provincial Governor"** for -1 days

### Flags set

`VortaScientist`

## Option 8 of 11: Requires a Vorta Scientist.

Button text key: `STH_dominion_flavour.3050.d2`

### Requires

The option can only be picked if:

- You can assign a Vorta Scientist as a Provincial Governor to the \[From.GetName\]. Only one leader of each type may be assigned to this empire at any given time. The Scientist will gain the Proctor buff. Provincial Governor - Proctor Global Research: +15%
- The source exists
- Target "VortaScientist" exists
- **None of the following:**
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaScientist"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Target "VortaScientist" exists
  - **The source:**
    - **For any owned leader where:**
      - Leader flag *"VortaScientist"* is set

## Option 9 of 11: Retrieve Provincial Governor from the \[from.GetName\].

Button text key: `STH_dominion_flavour.3050.e`

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader flag *"JemHadarAdmiral"* is set OR Leader flag *"JemHadarGeneral"* is set OR Leader flag *"VortaGovernor"* is set OR Leader flag *"VortaScientist"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3051](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3051.md)

### Triggers events

- [Solid Workings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3051.md) (`STH_dominion_flavour.3051`)

## Option 10 of 11: Revise List.

Button text key: `STH_dominion_flavour.3050.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md)

### Triggers events

- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`)

## Option 11 of 11: Back.

Button text key: `STH_dominion_flavour.3050.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (3)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 6 "Leader Expeditions to \[from.GetName\]."
- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - via option 10 "Revise List."
- [Solid Workings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3051.md) (`STH_dominion_flavour.3051`) - via option 5 "Back."

## Triggers (3)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 11
- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - from option 10
- [Solid Workings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3051.md) (`STH_dominion_flavour.3051`) - from option 9

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) <- **this event**

## Flags set by this event

`JemHadarAdmiral`, `JemHadarGeneral`, `VortaGovernor`, `VortaScientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

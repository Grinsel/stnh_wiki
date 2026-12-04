# Walk the Plank

- **Type:** Event
- **ID:** `grand_archive.9010`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.9010](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.9010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** Walk the Plank (text key `grand_archive.9010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_acquire_asset` ([image](https://www.stnewhorizons.org/pictures/acquire_asset.webp))
- **Source file:** `grand_archive_events.txt`

## Description

Following the unwillingness of \[from.GetName\] to pay for \[fromfrom.GetHisHer\] return, enemy Commander \[fromfrom.GetName\] remains in our custody. What is to be \[fromfrom.GetHisHer\] fate?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Clone a leader:**
    - **Target:** fromfrom
    - **Effect:**
      - Remember this as target *"executed_commander_by"*
      - *@root = true*
- `event_target:executed_commander_by = true`
- **@Root:**
  - **Kill leader:**
    - Show Notification: **yes**
    - Executed: **yes**

## Options (3)

1. Public execution.
2. Release the prisoner on \[this.GetHomeWorldName\].
3. Maintain their incarceration.

## Option 1 of 3: Public execution.

Button text key: `grand_archive.9010.a`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophile
  - Is Pacifist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`

## Option 2 of 3: Release the prisoner on \[this.GetHomeWorldName\].

Button text key: `grand_archive.9010.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophobe
  - Is Militarist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 3 of 3: Maintain their incarceration.

Button text key: `grand_archive.9010.c`

### Effects

- Gain 100 intel on The source

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`) - via option 3 "We will not pay."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`)
- depth 1: [Walk the Plank](https://www.stnewhorizons.org/ai/events/grand_archive.9010.md) (`grand_archive.9010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

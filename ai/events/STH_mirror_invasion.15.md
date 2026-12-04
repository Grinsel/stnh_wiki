# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.15`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.15](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `tholian_room`
- **Source file:** `STH_mirror_invasion_events.txt`

## Description

Ah, \[Root.GetRulerTitle\] \[Root.Leader.GetName\]... My name is \[tholian_vanguard_leader.GetName\] and I come from the universe on the Other Side.

Let's get straight to the point. Your time in this world is short, so try not to make it even shorter by getting in my way.

You can leave now, and you have my word my fleet won't venture beyond the spatial interphase. Remaining will be considered a hostile act.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"tho_leader"*
- Set country flag *"tholian_vanguard_leader_met"*

## Options (5)

1. Why have you come here?
2. Can we not work together?
3. As long as you agree to stay in this system...
4. Return to your own universe. Now.
5. Welcome home lattice kin. We will prepare for the emergence.

## Option 1 of 5: Why have you come here?

Button text key: `STH_mirror_invasion.15.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** The lattice binds us all together.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Can we not work together?

Button text key: `STH_mirror_invasion.15.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** You are trespassing in a territorial annex of the Tholian Assembly. You must leave this area immediately.
- *Dialog only - no gameplay effects*

## Option 3 of 5: As long as you agree to stay in this system...

Button text key: `STH_mirror_invasion.15.c`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** In the interest of interstellar amity, we will wait. But be correct. We do not tolerate deceit.
- ***Behind the scenes:***
  - **Target "tholian vanguard":**
    - **Set Faction Hostility:**
      - Become hostile towards no
  - Set country flag *"mirror_universe_appeased_vanguard"*

### Flags set

`mirror_universe_appeased_vanguard`

## Option 4 of 5: Return to your own universe. Now.

Button text key: `STH_mirror_invasion.15.d`

### Requires

The option can only be picked if:

- **Not:** Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** We claim this territory and are prepared to use force, if necessary, to protect the lattice.

## Option 5 of 5: Welcome home lattice kin. We will prepare for the emergence.

Button text key: `STH_mirror_invasion.15.e`

### Shows if

The option is only shown if:

- Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** The lattice binds us together. We will prepare for the emergence.
- ***Behind the scenes:***
  - **Target "tholian vanguard":**
    - **Set Faction Hostility:**
      - Become hostile towards no
  - Set country flag *"mirror_universe_appeased_vanguard"*

### Flags set

`mirror_universe_appeased_vanguard`

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.14.md) (`STH_mirror_invasion.14`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.14.md) (`STH_mirror_invasion.14`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.14.md) (`STH_mirror_invasion.14`)
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.15.md) (`STH_mirror_invasion.15`) <- **this event**

## Flags set by this event

`mirror_universe_appeased_vanguard`, `tholian_vanguard_leader_met`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# STH_mirror_invasion.18

- **Type:** Event
- **ID:** `STH_mirror_invasion.18`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.18](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_mirror_invasion_events.txt`

## Trigger Conditions

The event can only fire if:

- FROM exists
- **FROM:**
  - Country flag *"mirror_universe_invasion_force"* is set OR Country flag *"terran_empire_vanguard"* is set OR Country flag *"klingon_cardassian_alliance_vanguard"* is set OR Country flag *"tholian_vanguard"* is set
  - **None of the following:**
    - **For any owned fleet where:**
      - **Not:** Is the same as FROMFROMFROM

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Destroy country: yes

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "mirror universe target":**
    - Trigger event [STH_mirror_invasion.19](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_mirror_invasion.18`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.18.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_mirror_invasion.18`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.18.md) <- **this event**
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

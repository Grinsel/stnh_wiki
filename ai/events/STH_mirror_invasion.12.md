# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.12`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.12](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.12)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `sth_GFX_evt_MirrorUniverse1b` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1b.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Apparently confirming \[mirror_universe_escapee.GetName\]'s story, the \[Root.GetName\] reports the detection of a large number of ships near the \[mirror_universe_portal_system_1.GetName\]. The designs appear to be familiar...

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"mirror_universe_crisis_escapee_met"* is set

## Description variant 2 of 2

The \[Root.GetName\] reports the detection of a large number of ships near the \[mirror_universe_portal_system_1.GetName\]. The designs appear to be familiar...

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"mirror_universe_crisis_escapee_met"* is set

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"mirror_universe_portal_system_1"* is set
  - Star flag *"kcaInvasion"* is set
- The owner exists
- **The owner:**
  - Country flag *"mirror_universe_crisis"* is set
  - Country flag *"klingon_empire"* is set OR Is Cardassia Story Empire:
  - **None of these:**
    - Country flag *"mirror_universe_crisis_resolved_won"* is set
    - Country flag *"mirror_universe_crisis_first_portal_seen"* is set
    - Country flag *"mirror_universe_crisis_full_invasion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"mirror_universe_crisis_first_portal_seen"*
  - Establish Communications No Message: Event Target:Klingon Cardassian Alliance Vanguard

## Options (2)

1. Open a channel.
2. Red alert!

## Option 1 of 2: Open a channel.

Button text key: `STH_mirror_invasion.12.a`

## Option 2 of 2: Red alert!

Button text key: `STH_mirror_invasion.12.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - **If the following is true:**
      - **Not:** Country flag *"klingon_cardassian_alliance_vanguard_leader_met"* is set
    - **Then do:**
      - Trigger event [STH_mirror_invasion.13](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.13.md) after 2 days
    - Remove Point Of Interest: Mirror Universe Kca Spawn 1

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (1)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.13.md) (`STH_mirror_invasion.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.12.md) (`STH_mirror_invasion.12`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.12.md) (`STH_mirror_invasion.12`) <- **this event**
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.13.md) (`STH_mirror_invasion.13`)

## Flags set by this event

`mirror_universe_crisis_first_portal_seen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

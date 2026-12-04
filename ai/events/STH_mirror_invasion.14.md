# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.14`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.14](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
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
  - Star flag *"thoInvasion"* is set
- The owner exists
- **The owner:**
  - Country flag *"mirror_universe_crisis"* is set
  - **None of the following:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"klingon_empire"* is set OR Is Cardassia Story Empire:
  - **None of these:**
    - Country flag *"mirror_universe_crisis_resolved_won"* is set
    - Country flag *"mirror_universe_crisis_first_portal_seen"* is set
    - Country flag *"mirror_universe_crisis_full_invasion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"mirror_universe_crisis_first_portal_seen"*
  - Establish Communications No Message: Event Target:Tholian Vanguard

## Options (3)

1. Open a channel.
2. Red alert!
3. Reinforcements have arrived.

## Option 1 of 3: Open a channel.

Button text key: `STH_mirror_invasion.14.a`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The owner:**
    - Country flag *"tholian_assembly"* is set

## Option 2 of 3: Red alert!

Button text key: `STH_mirror_invasion.14.b`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The owner:**
    - Country flag *"tholian_assembly"* is set

## Option 3 of 3: Reinforcements have arrived.

Button text key: `STH_mirror_invasion.14.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"tholian_assembly"* is set

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - **If the following is true:**
      - **Not:** Country flag *"tholian_vanguard_leader_met"* is set
    - **Then do:**
      - Trigger event [STH_mirror_invasion.15](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.15.md) after 2 days
    - Remove Point Of Interest: Mirror Universe Tho Spawn 1

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (1)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.15.md) (`STH_mirror_invasion.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.14.md) (`STH_mirror_invasion.14`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.14.md) (`STH_mirror_invasion.14`) <- **this event**
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.15.md) (`STH_mirror_invasion.15`)

## Flags set by this event

`mirror_universe_crisis_first_portal_seen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

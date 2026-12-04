# Ancient Mining Drones

- **Type:** Event
- **ID:** `story.301`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.301](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Ancient Mining Drones (text key `story.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Reports of deep-space drone vessels unattached to the \[Root.GetName\] in certain systems have been investigated. These drones appear to be the workers and custodians of an autonomous orbital mining operation, established millennia ago and then soon abandoned by all but the drones themselves, judging by the state of the processing equipment.

The drones seem to lack any comms protocols - at least any decipherable by the \[Root.GetName\] - and react with hostility to \[Root.GetSpeciesAdj\] ships entering the system.

Their presence in the \[From.From.GetName\] system is an inconvenience.

**Condition** (this text is used if):

- Is an Assimilator empire

## Description variant 2 of 4

Reports of deep-space drones in certain systems have been investigated. The drones appear to be the workers and custodians of an autonomous orbital mining operation, established millennia ago and then soon abandoned by all but the drones themselves, judging by the state of the processing equipment. Their purpose is obvious enough - mining - but who it is that tasked them is not immediately apparent. What is obvious is that no shipment of minerals has been retrieved from this system in hundreds, if not thousands of years.

They may only be old drones, but they should be kept under close watch by the \[Root.Owner.GetName\].

**Condition** (this text is used if):

- Has **Materialist** ethic OR Has **Fanatic Materialist** ethic
- Has Normal Events: **yes**

## Description variant 3 of 4

Reports of deep-space drones in certain systems have been investigated. The drones appear to be the workers and custodians of an autonomous orbital mining operation, established millennia ago and then soon abandoned by all but the drones themselves, judging by the state of the processing equipment.

The drones seem to lack any diplomatic comms protocols - at least any decipherable by the \[Root.Owner.GetName\] - and react with hostility to \[Root.Owner.GetSpeciesAdj\] ships entering the system.

Their presence in the \[Root.System.GetName\] system is intriguing, and we should attempt to learn more about them.

**Condition** (this text is used if):

- Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
- Has Normal Events: **yes**

## Description variant 4 of 4

Reports of deep-space drones in certain systems have been investigated. The drones appear to be the workers and custodians of an autonomous orbital mining operation, established millennia ago and then soon abandoned by all but the drones themselves, judging by the state of the processing equipment. The drones possess powerful mining lasers and make obviously threatening, if not outright hostile, overtures toward \[Root.Owner.GetSpeciesAdj\] vessels when approached.

They may only be old drones, but they should be kept under close watch by the \[Root.Owner.GetName\].

**Condition** (this text is used if):

- **None of the following:**
  - Has **Materialist** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Pacifist** ethic
  - Has **Fanatic Pacifist** ethic
- Has Normal Events: **yes**

## Options (1)

1. Establish a listening post on \[Root.Capital.GetName\].

## Option 1 of 1: Establish a listening post on \[Root.Capital.GetName\].

Button text key: `story.301.a`

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Drone Study
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`story.300`](https://www.stnewhorizons.org/ai/events/story.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`story.300`](https://www.stnewhorizons.org/ai/events/story.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`story.300`](https://www.stnewhorizons.org/ai/events/story.300.md)
- depth 1: [Ancient Mining Drones](https://www.stnewhorizons.org/ai/events/story.301.md) (`story.301`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
